-- Apply in staging first. New tables are service-role only. No public storage URLs.
create table public.admin_sessions (
 id text primary key, credential_version text not null, expires_at timestamptz not null
);
alter table public.admin_sessions enable row level security;
revoke all on public.admin_sessions from public, anon, authenticated;
grant all on public.admin_sessions to service_role;
create table public.request_limits (key text primary key, hits integer not null, expires_at timestamptz not null);
alter table public.request_limits enable row level security;
revoke all on public.request_limits from public, anon, authenticated;
grant all on public.request_limits to service_role;
create function public.consume_request_limit(bucket_key text, max_hits integer, window_seconds integer)
returns boolean language plpgsql security definer set search_path = '' as $$
declare n integer;
begin
 insert into public.request_limits as b values (bucket_key, 1, now() + make_interval(secs => window_seconds))
 on conflict (key) do update set
 hits = case when b.expires_at <= now() then 1 else b.hits + 1 end,
 expires_at = case when b.expires_at <= now() then now() + make_interval(secs => window_seconds) else b.expires_at end
 returning hits into n;
 return n <= max_hits;
end $$;
revoke all on function public.consume_request_limit(text,integer,integer) from public, anon, authenticated;
grant execute on function public.consume_request_limit(text,integer,integer) to service_role;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('ecg-private','ecg-private',false,5242880,array['image/jpeg','image/png','application/pdf'])
on conflict (id) do update set public=false, file_size_limit=5242880, allowed_mime_types=excluded.allowed_mime_types;
-- Deliberately no anon/authenticated storage.objects policy for this bucket.
create policy ecg_private_deny_client_access on storage.objects as restrictive for all
to anon, authenticated using (bucket_id <> 'ecg-private') with check (bucket_id <> 'ecg-private');
create table public.ecg_submissions (
 id uuid primary key, full_name text not null, email text not null, phone text,
 object_path text not null unique, mime_type text not null, size_bytes integer not null,
 created_at timestamptz not null default now(), expires_at timestamptz not null default now() + interval '7 days',
 consent_version text not null, consent_at timestamptz not null default now(),
 mail_state text not null default 'pending' check (mail_state in ('pending','sent','failed')),
 mail_attempted_at timestamptz
 ,upload_state text not null default 'pending' check (upload_state in ('pending','ready'))
);
alter table public.ecg_submissions enable row level security;
revoke all on public.ecg_submissions from public, anon, authenticated;
grant all on public.ecg_submissions to service_role;

create table public.content_translations (
 source_key text not null, locale text not null check (locale in ('en','ru')),
 source_text text not null, source_hash text not null, translated_text text not null,
 kind text not null check (kind in ('site','post')), status text not null default 'draft' check (status in ('draft','published')),
 reviewed_at timestamptz, updated_at timestamptz not null default now(), primary key(source_key,locale)
);
alter table public.content_translations enable row level security;
revoke all on public.content_translations from public, anon, authenticated;
grant all on public.content_translations to service_role;
