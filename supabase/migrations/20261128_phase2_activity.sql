-- LearnSphere Phase 2: real activity and study-session storage.
create unique index if not exists learning_activity_user_date on public.learning_activity(user_id, activity_date);
create table if not exists public.study_sessions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid references public.courses(id) on delete set null,
  started_at timestamptz not null,
  ended_at timestamptz,
  minutes integer default 0,
  kind text default 'study',
  created_at timestamptz default now()
);
alter table public.study_sessions enable row level security;
drop policy if exists "users own study sessions" on public.study_sessions;
create policy "users own study sessions" on public.study_sessions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
