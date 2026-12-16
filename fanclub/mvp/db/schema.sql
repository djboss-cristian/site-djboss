-- Fase 2/10 — schema mínimo auditável (Postgres/Supabase)
-- Convenções: ledger imutável; crédito só server-side; idempotency_key única.

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  display_name text not null,
  city text,
  avatar_url text,
  fan_category_id text not null default 'novato',
  member_number int unique,
  created_at timestamptz not null default now()
);

create table if not exists wallets (
  user_id uuid primary key references users(id) on delete cascade,
  balance_coins int not null default 0,
  xp int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id),
  type text not null check (type in ('credit','debit','reversal')),
  amount_coins int not null,
  amount_xp int not null default 0,
  action_key text not null,           -- ex.: 'daily_login','quiz_week','poll_vote'
  idempotency_key text not null unique,
  note text,
  created_at timestamptz not null default now()
);

create table if not exists consents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id),
  term_version text not null,
  accepted_at timestamptz not null default now(),
  ip inet,
  user_agent text,
  scope text not null -- 'signup' | 'ugc_publish' | 'marketing' | ...
);

create table if not exists fan_cam_uploads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id),
  event_label text,
  city text,
  media_url text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  consent_id uuid references consents(id),
  created_at timestamptz not null default now()
);
