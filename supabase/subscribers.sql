-- Subscribers for Chinna's newsletter. Run against the remote project.

create extension if not exists pgcrypto;

create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  status text not null default 'active' check (status in ('active', 'unsubscribed')),
  created_at timestamptz not null default now(),
  unsubscribed_at timestamptz
);

create index if not exists subscribers_status_idx on public.subscribers (status);

alter table public.subscribers enable row level security;

drop policy if exists "public insert subscribers" on public.subscribers;
drop policy if exists "authenticated read subscribers" on public.subscribers;

create policy "public insert subscribers"
  on public.subscribers
  for insert
  to anon, authenticated
  with check (true);

create policy "authenticated read subscribers"
  on public.subscribers
  for select
  to authenticated
  using (true);

create or replace function public.subscribe_email(p_email text)
returns public.subscribers
language plpgsql
security definer
set search_path = public
as $$
declare
  row public.subscribers;
  normalized text;
begin
  normalized := lower(trim(p_email));
  if normalized is null or normalized !~ '^[^@]+@[^@]+\.[^@]+$' then
    raise exception 'Invalid email';
  end if;

  insert into public.subscribers (email, status, unsubscribed_at)
  values (normalized, 'active', null)
  on conflict (email) do update
    set status = 'active',
        unsubscribed_at = null
  returning * into row;

  return row;
end;
$$;

revoke all on function public.subscribe_email(text) from public;
grant execute on function public.subscribe_email(text) to anon, authenticated;

create or replace function public.list_subscribers()
returns setof public.subscribers
language sql
security definer
set search_path = public
as $$
  select * from public.subscribers order by created_at desc;
$$;

revoke all on function public.list_subscribers() from public;
grant execute on function public.list_subscribers() to authenticated, service_role;

notify pgrst, 'reload schema';
