-- v215: shared settings of the executive-report sender (Web App URL, secret, recipients, schedules) for all team devices.
-- Run once in Supabase > SQL Editor. Adds ONE new table; existing tables and data are not touched. Safe to run again.
-- Only signed-in team accounts with role admin / editor can read or write. Anonymous guests and viewers get nothing.

create table if not exists public.qe_report_server (
  id          int primary key default 1 check (id = 1),
  cfg         jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);

alter table public.qe_report_server enable row level security;
revoke all on public.qe_report_server from anon, authenticated;
grant select, insert, update on public.qe_report_server to authenticated;

drop policy if exists qe_report_server_select on public.qe_report_server;
drop policy if exists qe_report_server_insert on public.qe_report_server;
drop policy if exists qe_report_server_update on public.qe_report_server;

create policy qe_report_server_select on public.qe_report_server for select to authenticated
using (
  coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) = false
  and exists (select 1 from public.qe_user_roles r where r.user_id = auth.uid() and r.role::text in ('admin', 'editor'))
);

create policy qe_report_server_insert on public.qe_report_server for insert to authenticated
with check (
  coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) = false
  and exists (select 1 from public.qe_user_roles r where r.user_id = auth.uid() and r.role::text in ('admin', 'editor'))
);

create policy qe_report_server_update on public.qe_report_server for update to authenticated
using (
  coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) = false
  and exists (select 1 from public.qe_user_roles r where r.user_id = auth.uid() and r.role::text in ('admin', 'editor'))
)
with check (
  coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) = false
  and exists (select 1 from public.qe_user_roles r where r.user_id = auth.uid() and r.role::text in ('admin', 'editor'))
);
