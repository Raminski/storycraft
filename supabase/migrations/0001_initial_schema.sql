create extension if not exists pgcrypto;

create type public.skill_type as enum (
  'observation', 'emotion', 'character', 'dialogue',
  'imagery', 'subtext', 'pacing', 'voice'
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  experience_level text,
  preferred_session_minutes integer not null default 10,
  practice_days_per_week integer not null default 5,
  reminder_time time,
  notifications_enabled boolean not null default false,
  total_xp integer not null default 0 check (total_xp >= 0),
  current_streak integer not null default 0 check (current_streak >= 0),
  longest_streak integer not null default 0 check (longest_streak >= 0),
  onboarding_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.exercises (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  target_skill public.skill_type not null,
  secondary_skills public.skill_type[] not null default '{}',
  difficulty integer not null check (difficulty between 1 and 5),
  objective text not null,
  prompt text not null,
  constraints jsonb not null default '[]'::jsonb,
  minimum_words integer not null default 0,
  maximum_words integer not null,
  estimated_minutes integer not null,
  rubric jsonb not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.drafts (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  exercise_id uuid not null references public.exercises(id) on delete cascade,
  content text not null default '',
  revision_number integer not null default 1,
  client_updated_at timestamptz not null,
  server_updated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (user_id, exercise_id, revision_number)
);

create table public.submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  exercise_id uuid not null references public.exercises(id),
  idempotency_key uuid not null,
  response text not null,
  revision_of uuid references public.submissions(id),
  feedback jsonb not null,
  target_skill_score integer not null check (target_skill_score between 1 and 5),
  constraint_score integer not null check (constraint_score between 1 and 5),
  clarity_score integer not null check (clarity_score between 1 and 5),
  xp_awarded integer not null check (xp_awarded >= 0),
  created_at timestamptz not null default now(),
  unique (user_id, idempotency_key)
);

create table public.user_skills (
  user_id uuid not null references auth.users(id) on delete cascade,
  skill public.skill_type not null,
  signal integer not null default 50 check (signal between 0 and 100),
  exercises_completed integer not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, skill)
);

create table public.daily_activity (
  user_id uuid not null references auth.users(id) on delete cascade,
  activity_date date not null,
  exercises_completed integer not null default 0,
  xp_earned integer not null default 0,
  primary key (user_id, activity_date)
);

create table public.user_devices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  expo_push_token text not null,
  platform text not null check (platform in ('ios', 'android')),
  device_name text,
  notifications_enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, expo_push_token)
);

alter table public.profiles enable row level security;
alter table public.exercises enable row level security;
alter table public.drafts enable row level security;
alter table public.submissions enable row level security;
alter table public.user_skills enable row level security;
alter table public.daily_activity enable row level security;
alter table public.user_devices enable row level security;

create policy "Public can read active exercises" on public.exercises for select using (active = true);
create policy "Users read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users manage own drafts" on public.drafts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users read own submissions" on public.submissions for select using (auth.uid() = user_id);
create policy "Users read own skills" on public.user_skills for select using (auth.uid() = user_id);
create policy "Users read own activity" on public.daily_activity for select using (auth.uid() = user_id);
create policy "Users manage own devices" on public.user_devices for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id) values (new.id);
  insert into public.user_skills (user_id, skill)
  select new.id, value::public.skill_type
  from unnest(enum_range(null::public.skill_type)::text[]) value;
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();
