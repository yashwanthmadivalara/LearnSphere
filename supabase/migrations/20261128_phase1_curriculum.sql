-- LearnSphere Phase 1: curriculum security and compatibility migration.
-- Run this migration only; do not rerun the original schema file.
create table if not exists public.modules (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  position integer default 0
);

create table if not exists public.topics (
  id uuid primary key default uuid_generate_v4(),
  module_id uuid not null references public.modules(id) on delete cascade,
  title text not null,
  description text,
  status text default 'Not Started',
  position integer default 0,
  due_date date,
  estimated_minutes integer default 0
);

alter table public.modules enable row level security;
alter table public.topics enable row level security;

drop policy if exists "users own modules" on public.modules;
create policy "users own modules" on public.modules
for all using (
  exists (select 1 from public.courses c where c.id = modules.course_id and c.user_id = auth.uid())
)
with check (
  exists (select 1 from public.courses c where c.id = modules.course_id and c.user_id = auth.uid())
);

drop policy if exists "users own topics" on public.topics;
create policy "users own topics" on public.topics
for all using (
  exists (
    select 1 from public.modules m
    join public.courses c on c.id = m.course_id
    where m.id = topics.module_id and c.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.modules m
    join public.courses c on c.id = m.course_id
    where m.id = topics.module_id and c.user_id = auth.uid()
  )
);
