-- Aggregate page visits only: no IP addresses, cookies or visitor identifiers.
create table public.post_views (
  post_id bigint primary key check (post_id > 0),
  views bigint not null default 0 check (views >= 0)
);
alter table public.post_views enable row level security;
revoke all on public.post_views from public, anon, authenticated;
grant all on public.post_views to service_role;

-- Atomic upsert prevents lost increments across concurrent Passenger workers.
create function public.increment_post_views(target_post_id bigint)
returns bigint language sql security definer set search_path = '' as $$
  insert into public.post_views as p (post_id, views)
  values (target_post_id, 1)
  on conflict (post_id) do update set views = p.views + 1
  returning views;
$$;
revoke all on function public.increment_post_views(bigint) from public, anon, authenticated;
grant execute on function public.increment_post_views(bigint) to service_role;
