-- GENZ CODERS — run in Supabase SQL Editor (free tier)
-- Dashboard → SQL → New query → paste → Run

-- Better Auth core tables (public schema)
create table if not exists "user" (
  id text primary key,
  name text not null,
  email text not null unique,
  email_verified boolean not null default false,
  image text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists "session" (
  id text primary key,
  expires_at timestamptz not null,
  token text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  ip_address text,
  user_agent text,
  user_id text not null references "user" (id) on delete cascade
);

create index if not exists session_user_id_idx on "session" (user_id);

create table if not exists "account" (
  id text primary key,
  account_id text not null,
  provider_id text not null,
  user_id text not null references "user" (id) on delete cascade,
  access_token text,
  refresh_token text,
  id_token text,
  access_token_expires_at timestamptz,
  refresh_token_expires_at timestamptz,
  scope text,
  password text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists account_user_id_idx on "account" (user_id);

create table if not exists "verification" (
  id text primary key,
  identifier text not null,
  value text not null,
  expires_at timestamptz not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Parent messages inbox (free server storage — read in Supabase Table Editor)
create table if not exists parent_messages (
  id bigserial primary key,
  user_id text not null references "user" (id) on delete cascade,
  parent_name text not null,
  reply_email text not null,
  body text not null,
  inbox text not null default 'souravsuvra007@gmail.com',
  created_at timestamptz not null default now()
);

create index if not exists parent_messages_user_idx on parent_messages (user_id);
create index if not exists parent_messages_created_idx on parent_messages (created_at desc);
create index if not exists parent_messages_inbox_idx on parent_messages (inbox);

-- Optional: cloud lesson progress for signed-in parents
create table if not exists learner_progress (
  user_id text primary key references "user" (id) on delete cascade,
  stars integer not null default 0,
  cleared text not null default '[]',
  games text not null default '[]',
  critter text not null default 'fox',
  learner_name text not null default '',
  updated_at timestamptz not null default now()
);

-- Helpful RLS off for service-role / direct Pool access from the Next.js server.
-- The app uses the database password (server only), not the anon key.
alter table "user" enable row level security;
alter table "session" enable row level security;
alter table "account" enable row level security;
alter table "verification" enable row level security;
alter table parent_messages enable row level security;
alter table learner_progress enable row level security;

-- Allow service role / table owner full access (Next.js uses connection string)
-- Policies below are for safety if someone uses the anon key by mistake.
drop policy if exists "service full user" on "user";
-- No anon policies: only the server Pool (postgres role) should touch these tables.
