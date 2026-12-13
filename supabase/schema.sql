-- Run this once in Supabase: SQL Editor > New query > paste > Run.
-- Stores only what the app needs: username, age, consent record, progress,
-- and (for paid plans) a parent's email and consent.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique check (username ~ '^[A-Za-z0-9_]{3,20}$'),
  age int not null check (age between 5 and 120),
  guardian_aware_at timestamptz,
  seen_sign_off_notice boolean not null default false,
  completed_lessons text[] not null default '{}',
  created_at timestamptz not null default now(),
  -- Under-18s must have ticked "my parent or guardian knows".
  constraint guardian_aware_for_minors check (age >= 18 or guardian_aware_at is not null)
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'active', 'cancelled')),
  price_rand int not null default 25,
  parent_email text not null check (parent_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  parent_consent_at timestamptz not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;

-- Each person can see and change only their own rows.
drop policy if exists "own profile read" on public.profiles;
create policy "own profile read" on public.profiles for select using (auth.uid() = id);

drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "own subscriptions read" on public.subscriptions;
create policy "own subscriptions read" on public.subscriptions for select using (auth.uid() = user_id);

-- The app may only ask for a subscription. Turning it 'active' is done by the
-- payment provider's webhook with the service key, never from the browser.
drop policy if exists "request subscription" on public.subscriptions;
create policy "request subscription" on public.subscriptions for insert
  with check (auth.uid() = user_id and status = 'pending');

-- Users cannot change their username after sign-up. (guardian_aware_at can
-- be set when someone changes their age to under 18 in Settings.)
revoke update on public.profiles from authenticated;
grant update (age, guardian_aware_at, seen_sign_off_notice, completed_lessons) on public.profiles to authenticated;

-- Make the profile when someone signs up, from the sign-up form's data.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_age int := (new.raw_user_meta_data ->> 'age')::int;
  v_aware boolean := coalesce((new.raw_user_meta_data ->> 'guardian_aware')::boolean, false);
begin
  insert into public.profiles (id, username, age, guardian_aware_at)
  values (
    new.id,
    new.raw_user_meta_data ->> 'username',
    v_age,
    case when v_age < 18 and v_aware then now() else null end
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- POPIA: people can delete their own account and everything linked to it.
create or replace function public.delete_my_account()
returns void language sql security definer set search_path = public as $$
  delete from auth.users where id = auth.uid();
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
