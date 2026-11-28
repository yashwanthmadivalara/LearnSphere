-- LearnSphere Phase 4: optional curriculum references for notes.
alter table public.notes add column if not exists module_title text;
alter table public.notes add column if not exists topic_title text;
