-- LearnSphere Phase 3: retain each spaced-repetition review decision.
alter table public.revision_schedule add column if not exists history jsonb not null default '[]'::jsonb;
