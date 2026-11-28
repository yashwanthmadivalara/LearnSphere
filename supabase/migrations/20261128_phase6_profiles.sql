-- LearnSphere Phase 6: synchronized user profile and learning preferences.
alter table public.profiles add column if not exists theme text default 'dark';
alter table public.profiles add column if not exists daily_goal_minutes integer default 150;
alter table public.profiles add column if not exists notifications_enabled boolean default true;
alter table public.profiles add column if not exists notification_lead_minutes integer default 10;
alter table public.profiles add column if not exists updated_at timestamptz default now();

drop policy if exists "users own profile" on public.profiles;
create policy "users own profile" on public.profiles
for all using (auth.uid() = id) with check (auth.uid() = id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.email))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();
