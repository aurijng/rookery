-- Invite-only registration enforced in the database, not the UI.
create table public.invite_codes (
  code text primary key,
  max_uses int not null default 50,
  uses int not null default 0,
  expires_at timestamptz,
  active boolean not null default true
);
alter table public.invite_codes enable row level security;  -- no policies = no client access at all

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  username text unique not null check (username ~ '^[a-z0-9_]{3,20}$'),
  bio text default '' check (char_length(bio) <= 200),
  rating int not null default 800,
  puzzle_rating int not null default 800,
  accent text default '#4C5BD4',
  created_at timestamptz default now()
);
alter table public.profiles enable row level security;
create policy "members read profiles" on public.profiles for select to authenticated using (true);
create policy "owner updates profile" on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());
-- Note: rating columns should move to a server-only table before launch so users cannot edit their own rating.

create or replace function public.check_invite() returns trigger
language plpgsql security definer set search_path = public as $$
declare c text := new.raw_user_meta_data->>'invite_code';
begin
  update invite_codes set uses = uses + 1
   where code = c and active and uses < max_uses and (expires_at is null or expires_at > now());
  if not found then raise exception 'invalid invite code'; end if;
  return new;
end $$;
create trigger before_signup_check_invite before insert on auth.users
  for each row execute function public.check_invite();

create or replace function public.create_profile() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, username) values (new.id, new.raw_user_meta_data->>'username');
  return new;
end $$;
create trigger after_signup_create_profile after insert on auth.users
  for each row execute function public.create_profile();

-- Create your codes (run in the SQL editor, never from the client):
-- insert into invite_codes (code, max_uses) values ('MYSCHOOL-2026', 200);
