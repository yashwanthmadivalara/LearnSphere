-- LearnSphere Phase 5: persisted quiz/flashcard decks and attempt history.
create table if not exists public.assessments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 180),
  course_name text not null default 'Personal learning',
  kind text not null default 'quiz' check (kind in ('quiz', 'flashcard')),
  questions jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.assessment_attempts (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references public.assessments(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  score integer not null check (score between 0 and 100),
  answers jsonb not null default '{}'::jsonb,
  completed_at timestamptz not null default now()
);

alter table public.assessments enable row level security;
alter table public.assessment_attempts enable row level security;
drop policy if exists "users own assessments" on public.assessments;
create policy "users own assessments" on public.assessments for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "users own assessment attempts" on public.assessment_attempts;
create policy "users own assessment attempts" on public.assessment_attempts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create index if not exists assessments_user_created_idx on public.assessments(user_id, created_at desc);
create index if not exists assessment_attempts_user_completed_idx on public.assessment_attempts(user_id, completed_at desc);
