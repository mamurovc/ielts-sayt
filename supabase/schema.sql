-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table (extends auth.users)
create table public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  full_name text,
  avatar_url text,
  target_band numeric(2,1) check (target_band >= 4.0 and target_band <= 9.0),
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Practice results
create table public.practice_results (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  skill text check (skill in ('reading', 'listening', 'writing', 'speaking')) not null,
  score integer not null,
  band numeric(2,1) not null,
  duration_seconds integer not null,
  completed_at timestamptz default now() not null
);

-- Vocabulary words (global)
create table public.vocabulary_words (
  id uuid default uuid_generate_v4() primary key,
  word text not null,
  definition text not null,
  example text not null,
  category text not null,
  difficulty text check (difficulty in ('beginner', 'intermediate', 'advanced')) not null,
  created_at timestamptz default now() not null
);

-- User vocabulary progress
create table public.user_vocabulary (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  word_id uuid references public.vocabulary_words(id) on delete cascade not null,
  learned boolean default false not null,
  last_reviewed timestamptz,
  unique(user_id, word_id)
);

-- RLS policies
alter table public.profiles enable row level security;
alter table public.practice_results enable row level security;
alter table public.vocabulary_words enable row level security;
alter table public.user_vocabulary enable row level security;

-- Profiles: users can read/update only their own profile
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);

-- Practice results: users can read/insert their own results
create policy "Users can view own results" on public.practice_results for select using (auth.uid() = user_id);
create policy "Users can insert own results" on public.practice_results for insert with check (auth.uid() = user_id);

-- Vocabulary words: everyone can read
create policy "Anyone can view words" on public.vocabulary_words for select using (true);

-- User vocabulary: users manage their own
create policy "Users can view own vocabulary" on public.user_vocabulary for select using (auth.uid() = user_id);
create policy "Users can insert own vocabulary" on public.user_vocabulary for insert with check (auth.uid() = user_id);
create policy "Users can update own vocabulary" on public.user_vocabulary for update using (auth.uid() = user_id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Auto-update updated_at
create or replace function public.update_updated_at()
returns trigger language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger update_profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.update_updated_at();

-- Sample vocabulary words
insert into public.vocabulary_words (word, definition, example, category, difficulty) values
  ('sustainable', 'Able to continue at the same rate without harming the environment', 'We need sustainable energy sources to combat climate change.', 'environment', 'intermediate'),
  ('biodiversity', 'The variety of plant and animal life in the world or habitat', 'The rainforest has incredible biodiversity with thousands of species.', 'environment', 'advanced'),
  ('deforestation', 'The process of clearing forests for other land uses', 'Deforestation in the Amazon has accelerated in recent years.', 'environment', 'intermediate'),
  ('automation', 'The use of technology to perform tasks without human intervention', 'Factory automation has replaced many manual jobs.', 'technology', 'intermediate'),
  ('algorithm', 'A set of rules followed by a computer to solve a problem', 'Social media algorithms decide what content you see.', 'technology', 'advanced'),
  ('epidemic', 'A widespread occurrence of an infectious disease', 'The flu epidemic affected millions of people across the country.', 'health', 'intermediate'),
  ('curriculum', 'The subjects comprising a course of study', 'The school updated its curriculum to include digital literacy.', 'education', 'beginner'),
  ('inflation', 'A general increase in prices over time', 'High inflation has reduced the purchasing power of consumers.', 'economics', 'intermediate'),
  ('globalisation', 'The process of international integration and interconnection', 'Globalisation has made the world economy more interdependent.', 'society', 'advanced'),
  ('consequently', 'As a result; therefore', 'The project was delayed; consequently, costs increased significantly.', 'society', 'beginner');
