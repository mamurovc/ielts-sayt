-- ============================================================
-- ADMIN SCHEMA — run this in Supabase SQL Editor
-- ============================================================

-- 1. Add is_admin flag to profiles
alter table public.profiles
  add column if not exists is_admin boolean default false not null;

-- 2. Daily activity tracking (one row per user per day)
create table if not exists public.user_activity (
  id           uuid default uuid_generate_v4() primary key,
  user_id      uuid references auth.users(id) on delete cascade not null,
  activity_date date default current_date not null,
  unique(user_id, activity_date)
);

alter table public.user_activity enable row level security;

-- Users can log their own activity
create policy "Users can upsert own activity"
  on public.user_activity for insert
  with check (auth.uid() = user_id);

-- Admins can read all activity
create policy "Admins can view all activity"
  on public.user_activity for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and is_admin = true
    )
  );

-- 3. Update profiles RLS so admins can read all profiles
drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using (
    auth.uid() = id
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.is_admin = true
    )
  );

-- 4. Update practice_results RLS so admins can read all results
drop policy if exists "Users can view own results" on public.practice_results;
create policy "Users can view own results"
  on public.practice_results for select
  using (
    auth.uid() = user_id
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.is_admin = true
    )
  );

-- 5. Helper view: daily signup counts (last 30 days)
create or replace view public.daily_signups as
  select
    date_trunc('day', created_at)::date as signup_date,
    count(*)::int                        as count
  from public.profiles
  where created_at >= now() - interval '30 days'
  group by 1
  order by 1;

-- 6. Helper view: daily active users (last 30 days)
create or replace view public.daily_active_users as
  select
    activity_date,
    count(distinct user_id)::int as count
  from public.user_activity
  where activity_date >= current_date - 29
  group by activity_date
  order by activity_date;

-- 7. Make yourself admin — replace with your actual user UUID from Auth > Users
-- update public.profiles set is_admin = true where id = 'your-user-uuid-here';
