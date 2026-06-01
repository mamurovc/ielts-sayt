-- ═══════════════════════════════════════════════════════
--  Community features migration
--  Run this in Supabase SQL Editor after schema.sql
-- ═══════════════════════════════════════════════════════

-- Add is_admin to profiles (if not already added)
alter table public.profiles
  add column if not exists is_admin boolean default false not null;

-- ─── Forum posts ────────────────────────────────────────
create table if not exists public.community_posts (
  id          uuid default uuid_generate_v4() primary key,
  user_id     uuid references auth.users(id) on delete cascade not null,
  title       text not null,
  content     text not null,
  category    text not null check (category in (
    'General Discussion','Writing Feedback','Speaking Practice',
    'Tips & Resources','Study Partners','Success Stories'
  )),
  is_pinned   boolean default false not null,
  likes_count integer default 0 not null,
  created_at  timestamptz default now() not null,
  updated_at  timestamptz default now() not null
);

-- ─── Post likes (deduplication) ─────────────────────────
create table if not exists public.community_post_likes (
  post_id uuid references public.community_posts(id) on delete cascade not null,
  user_id uuid references auth.users(id) on delete cascade not null,
  primary key (post_id, user_id)
);

-- ─── Post comments ──────────────────────────────────────
create table if not exists public.community_comments (
  id         uuid default uuid_generate_v4() primary key,
  post_id    uuid references public.community_posts(id) on delete cascade not null,
  user_id    uuid references auth.users(id) on delete cascade not null,
  content    text not null,
  created_at timestamptz default now() not null
);

-- ─── Shared essays ──────────────────────────────────────
create table if not exists public.shared_essays (
  id             uuid default uuid_generate_v4() primary key,
  user_id        uuid references auth.users(id) on delete cascade not null,
  task_type      text not null check (task_type in ('Task 1', 'Task 2')),
  topic          text not null,
  content        text not null,
  word_count     integer not null,
  estimated_band numeric(2,1),
  ai_feedback    text,
  is_public      boolean default true not null,
  likes_count    integer default 0 not null,
  created_at     timestamptz default now() not null,
  updated_at     timestamptz default now() not null
);

-- ─── Essay comments ─────────────────────────────────────
create table if not exists public.essay_comments (
  id         uuid default uuid_generate_v4() primary key,
  essay_id   uuid references public.shared_essays(id) on delete cascade not null,
  user_id    uuid references auth.users(id) on delete cascade not null,
  content    text not null,
  created_at timestamptz default now() not null
);

-- ─── Daily challenges (created by admin) ────────────────
create table if not exists public.daily_challenges (
  id             uuid default uuid_generate_v4() primary key,
  skill          text not null check (skill in ('reading','listening','writing','speaking')),
  task_type      text not null,
  title          text not null,
  prompt         text not null,
  difficulty     text not null check (difficulty in ('beginner','intermediate','advanced')),
  points         integer default 100 not null,
  challenge_date date not null unique,
  created_at     timestamptz default now() not null
);

-- ─── Challenge submissions ───────────────────────────────
create table if not exists public.challenge_submissions (
  id             uuid default uuid_generate_v4() primary key,
  challenge_id   uuid references public.daily_challenges(id) on delete cascade not null,
  user_id        uuid references auth.users(id) on delete cascade not null,
  submission     text not null,
  estimated_band numeric(2,1),
  ai_feedback    text,
  submitted_at   timestamptz default now() not null,
  unique (challenge_id, user_id)
);

-- ═══════════════════════════════════════════════════════
--  Row Level Security
-- ═══════════════════════════════════════════════════════
alter table public.community_posts       enable row level security;
alter table public.community_post_likes  enable row level security;
alter table public.community_comments    enable row level security;
alter table public.shared_essays         enable row level security;
alter table public.essay_comments        enable row level security;
alter table public.daily_challenges      enable row level security;
alter table public.challenge_submissions enable row level security;

-- community_posts: everyone can read, auth users can create/manage own
create policy "Anyone can view posts"        on public.community_posts for select using (true);
create policy "Users can create posts"       on public.community_posts for insert with check (auth.uid() = user_id);
create policy "Users can update own posts"   on public.community_posts for update using (auth.uid() = user_id);
create policy "Users can delete own posts"   on public.community_posts for delete using (auth.uid() = user_id);
create policy "Admins can pin posts"         on public.community_posts for update using (
  exists (select 1 from public.profiles where id = auth.uid() and is_admin = true)
);

-- community_post_likes
create policy "Anyone can view likes"  on public.community_post_likes for select using (true);
create policy "Users can like"         on public.community_post_likes for insert with check (auth.uid() = user_id);
create policy "Users can unlike"       on public.community_post_likes for delete using (auth.uid() = user_id);

-- community_comments
create policy "Anyone can view comments"       on public.community_comments for select using (true);
create policy "Users can create comments"      on public.community_comments for insert with check (auth.uid() = user_id);
create policy "Users can delete own comments"  on public.community_comments for delete using (auth.uid() = user_id);

-- shared_essays: public essays visible to all, private only to owner
create policy "Anyone can view public essays"  on public.shared_essays for select using (is_public = true or auth.uid() = user_id);
create policy "Users can create essays"        on public.shared_essays for insert with check (auth.uid() = user_id);
create policy "Users can update own essays"    on public.shared_essays for update using (auth.uid() = user_id);
create policy "Users can delete own essays"    on public.shared_essays for delete using (auth.uid() = user_id);

-- essay_comments
create policy "Anyone can view essay comments"      on public.essay_comments for select using (true);
create policy "Users can create essay comments"     on public.essay_comments for insert with check (auth.uid() = user_id);
create policy "Users can delete own essay comments" on public.essay_comments for delete using (auth.uid() = user_id);

-- daily_challenges: everyone reads, only admins write
create policy "Anyone can view challenges" on public.daily_challenges for select using (true);
create policy "Admins manage challenges"   on public.daily_challenges for all using (
  exists (select 1 from public.profiles where id = auth.uid() and is_admin = true)
);

-- challenge_submissions
create policy "Users view own submissions"   on public.challenge_submissions for select using (auth.uid() = user_id);
create policy "Users can submit"             on public.challenge_submissions for insert with check (auth.uid() = user_id);
create policy "Users can update submission"  on public.challenge_submissions for update using (auth.uid() = user_id);

-- ═══════════════════════════════════════════════════════
--  Triggers
-- ═══════════════════════════════════════════════════════
create trigger update_community_posts_updated_at
  before update on public.community_posts
  for each row execute procedure public.update_updated_at();

create trigger update_shared_essays_updated_at
  before update on public.shared_essays
  for each row execute procedure public.update_updated_at();

-- Sync likes_count on community_posts via trigger
create or replace function public.sync_post_likes_count()
returns trigger language plpgsql as $$
begin
  if TG_OP = 'INSERT' then
    update public.community_posts set likes_count = likes_count + 1 where id = NEW.post_id;
  elsif TG_OP = 'DELETE' then
    update public.community_posts set likes_count = greatest(likes_count - 1, 0) where id = OLD.post_id;
  end if;
  return null;
end;
$$;

create trigger sync_post_likes
  after insert or delete on public.community_post_likes
  for each row execute procedure public.sync_post_likes_count();

-- ═══════════════════════════════════════════════════════
--  Sample daily challenge (today)
-- ═══════════════════════════════════════════════════════
insert into public.daily_challenges (skill, task_type, title, prompt, difficulty, points, challenge_date)
values (
  'writing', 'Task 2',
  'Free Internet Access',
  E'Some people think that the government should provide free internet access for all citizens. Others believe that individuals should pay for it themselves.\n\nDiscuss both views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
  'intermediate', 150, current_date
) on conflict (challenge_date) do nothing;
