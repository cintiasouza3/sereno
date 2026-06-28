-- 0001_sereno_schema.sql
-- App Sereno — tabelas com prefixo sereno_ e RLS por usuário.

create table if not exists sereno_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text,
  whatsapp text,                                  -- E.164
  consent_lgpd boolean not null default false,
  consent_contato boolean not null default false, -- receber WhatsApp
  consent_personalizacao boolean not null default false, -- sinais agregados
  consent_at timestamptz,
  premium_until timestamptz,
  notif_times jsonb not null default '["08:00","13:00","21:00"]',
  created_at timestamptz not null default now()
);

create table if not exists sereno_checkins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references sereno_profiles(id) on delete cascade,
  emotion text not null check (emotion in ('muito_bem','bem','neutro','mal','muito_mal')),
  intensity smallint not null check (intensity between 1 and 5),
  triggers text[] not null default '{}',
  note text,
  created_at timestamptz not null default now()
);

create table if not exists sereno_gamification (
  user_id uuid primary key references sereno_profiles(id) on delete cascade,
  streak_atual int not null default 0,
  streak_recorde int not null default 0,
  jardim_nivel int not null default 0,
  marcos text[] not null default '{}',
  last_checkin date
);

create table if not exists sereno_push_subs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references sereno_profiles(id) on delete cascade,
  endpoint text not null,
  keys jsonb not null,
  created_at timestamptz not null default now()
);

-- Eventos consumidos pelo ZapMan (contrato de integração).
create table if not exists sereno_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references sereno_profiles(id) on delete cascade,
  tipo text not null check (tipo in ('lead.novo','checkin.primeiro','checkin.recorrente','gatilho.predominante')),
  payload jsonb not null default '{}',
  consumed boolean not null default false,
  created_at timestamptz not null default now()
);

-- RLS: cada usuário só acessa o próprio dado.
alter table sereno_profiles enable row level security;
alter table sereno_checkins enable row level security;
alter table sereno_gamification enable row level security;
alter table sereno_push_subs enable row level security;
alter table sereno_events enable row level security;

create policy "self profile" on sereno_profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "self checkins" on sereno_checkins for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "self gamification" on sereno_gamification for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "self push" on sereno_push_subs for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "self events insert" on sereno_events for insert with check (auth.uid() = user_id);
-- Leitura/baixa de eventos pelo ZapMan é feita via service_role (bypassa RLS).
