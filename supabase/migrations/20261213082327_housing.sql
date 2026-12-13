create table public.housing_options (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 80),
  district text not null check (char_length(btrim(district)) between 1 and 60),
  rent integer not null check (rent between 1 and 10000000),
  commute integer not null check (commute between 0 and 300),
  created_at timestamptz not null default now()
);
create index housing_options_owner_created on public.housing_options (owner_id, created_at desc);
alter table public.housing_options enable row level security;
revoke all on public.housing_options from anon, authenticated;
grant select, delete on public.housing_options to authenticated;
grant insert (title, district, rent, commute), update (title, district, rent, commute) on public.housing_options to authenticated;
create policy housing_read on public.housing_options for select to authenticated using (
  (select auth.uid()) = owner_id or (select auth.jwt() -> 'app_metadata' ->> 'housing_role') = 'reviewer'
);
create policy housing_insert on public.housing_options for insert to authenticated with check (
  (select auth.uid()) = owner_id and (select auth.jwt() -> 'app_metadata' ->> 'housing_role') is distinct from 'reviewer'
);
create policy housing_update on public.housing_options for update to authenticated using (
  (select auth.uid()) = owner_id and (select auth.jwt() -> 'app_metadata' ->> 'housing_role') is distinct from 'reviewer'
) with check ((select auth.uid()) = owner_id);
create policy housing_delete on public.housing_options for delete to authenticated using (
  (select auth.uid()) = owner_id and (select auth.jwt() -> 'app_metadata' ->> 'housing_role') is distinct from 'reviewer'
);

create table public.housing_llm_limits (
  user_id uuid primary key references auth.users(id) on delete cascade,
  window_start timestamptz not null,
  calls integer not null check (calls between 1 and 3)
);
alter table public.housing_llm_limits enable row level security;
revoke all on public.housing_llm_limits from anon, authenticated;
create function public.take_housing_llm_slot() returns boolean language plpgsql security definer set search_path = '' as $$
declare caller uuid := auth.uid(); accepted boolean;
begin
  if caller is null or (auth.jwt() -> 'app_metadata' ->> 'housing_role') = 'reviewer' then
    return false;
  end if;
  insert into public.housing_llm_limits as limits (user_id, window_start, calls)
    values (caller, now(), 1)
    on conflict (user_id) do update set
      window_start = case when limits.window_start <= now() - interval '1 minute' then now() else limits.window_start end,
      calls = case when limits.window_start <= now() - interval '1 minute' then 1 else limits.calls + 1 end
    where limits.window_start <= now() - interval '1 minute' or limits.calls < 3
    returning true into accepted;
  return coalesce(accepted, false);
end;
$$;
revoke all on function public.take_housing_llm_slot() from public, anon, authenticated;
grant execute on function public.take_housing_llm_slot() to authenticated;
