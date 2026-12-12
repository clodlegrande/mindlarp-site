-- Standalone bootstrap for the RollyPay billing migration. The canonical
-- mindlarp schema and SSO identity links are owned by the MindLarp console
-- project; these if-not-exists definitions let `supabase db push` run on a
-- clean database and are no-ops where the console schema already exists.

create schema if not exists mindlarp;

create table if not exists mindlarp.users (
  id uuid primary key default gen_random_uuid(),
  email text unique,
  billing jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists mindlarp.usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references mindlarp.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create index if not exists usage_events_user_created_idx
  on mindlarp.usage_events (user_id, created_at desc);

create table if not exists public.sso_identity_links (
  id uuid primary key default gen_random_uuid(),
  site_user_id uuid not null unique references mindlarp.users(id) on delete cascade,
  auth_user_id uuid not null unique,
  email text not null,
  created_at timestamptz not null default now()
);

alter table mindlarp.users enable row level security;
alter table mindlarp.usage_events enable row level security;
alter table public.sso_identity_links enable row level security;

revoke all on mindlarp.users, mindlarp.usage_events, public.sso_identity_links from anon, authenticated;
grant all on mindlarp.users, mindlarp.usage_events, public.sso_identity_links to service_role;
