-- Omega RolePlay — database schema (PostgreSQL)

CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  username      TEXT UNIQUE NOT NULL,
  email         TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  display_name  TEXT,
  avatar_url    TEXT,
  role          TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'staff', 'admin')),
  player_uid    TEXT,
  bio           TEXT,
  discord       TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sessions (
  id         TEXT PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS departments (
  id          SERIAL PRIMARY KEY,
  slug        TEXT UNIQUE NOT NULL,
  name_fa     TEXT NOT NULL,
  name_en     TEXT NOT NULL,
  color       TEXT NOT NULL,
  icon        TEXT NOT NULL,
  description TEXT,
  is_open     BOOLEAN NOT NULL DEFAULT true,
  sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS gangs (
  id            SERIAL PRIMARY KEY,
  slug          TEXT UNIQUE NOT NULL,
  name          TEXT NOT NULL,
  leader        TEXT,
  members_count INTEGER NOT NULL DEFAULT 0,
  status        TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'recruiting')),
  color         TEXT NOT NULL DEFAULT '#18D8F2',
  description   TEXT,
  logo_url      TEXT,
  image_url     TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS gang_territories (
  id         SERIAL PRIMARY KEY,
  gang_id    INTEGER REFERENCES gangs(id) ON DELETE CASCADE,
  name       TEXT NOT NULL,
  area_label TEXT,
  color      TEXT NOT NULL DEFAULT '#18D8F2',
  x          NUMERIC NOT NULL DEFAULT 50,
  y          NUMERIC NOT NULL DEFAULT 50,
  size       NUMERIC NOT NULL DEFAULT 18,
  note       TEXT
);

CREATE TABLE IF NOT EXISTS recruitment_ads (
  id           SERIAL PRIMARY KEY,
  title        TEXT NOT NULL,
  type         TEXT NOT NULL CHECK (type IN ('gang', 'job')),
  gang_id      INTEGER REFERENCES gangs(id) ON DELETE SET NULL,
  department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
  description  TEXT,
  requirements TEXT,
  capacity     INTEGER NOT NULL DEFAULT 10,
  filled       INTEGER NOT NULL DEFAULT 0,
  contact_name TEXT,
  image_url    TEXT,
  status       TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'closed')),
  published_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS membership_applications (
  id             SERIAL PRIMARY KEY,
  user_id        INTEGER REFERENCES users(id) ON DELETE CASCADE,
  department_id  INTEGER REFERENCES departments(id) ON DELETE SET NULL,
  recruitment_id INTEGER REFERENCES recruitment_ads(id) ON DELETE SET NULL,
  username       TEXT NOT NULL,
  player_uid     TEXT NOT NULL,
  kind           TEXT NOT NULL DEFAULT 'department' CHECK (kind IN ('department', 'gang', 'job')),
  target_name    TEXT,
  message        TEXT,
  status         TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewing', 'approved', 'rejected')),
  admin_note     TEXT,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS players (
  id             SERIAL PRIMARY KEY,
  user_id        INTEGER REFERENCES users(id) ON DELETE SET NULL,
  character_name TEXT NOT NULL,
  player_uid     TEXT UNIQUE NOT NULL,
  avatar_url     TEXT,
  rank_title     TEXT,
  level          INTEGER NOT NULL DEFAULT 1,
  hours_played   INTEGER NOT NULL DEFAULT 0,
  gang_id        INTEGER REFERENCES gangs(id) ON DELETE SET NULL,
  department_id  INTEGER REFERENCES departments(id) ON DELETE SET NULL,
  wealth         BIGINT NOT NULL DEFAULT 0,
  events_joined  INTEGER NOT NULL DEFAULT 0,
  status         TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS gallery (
  id         SERIAL PRIMARY KEY,
  title      TEXT NOT NULL,
  category   TEXT NOT NULL DEFAULT 'environment' CHECK (category IN ('environment', 'events', 'players', 'videos')),
  media_type TEXT NOT NULL DEFAULT 'image' CHECK (media_type IN ('image', 'video')),
  url        TEXT NOT NULL,
  thumb_url  TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS support_tickets (
  id         SERIAL PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject    TEXT NOT NULL,
  category   TEXT NOT NULL DEFAULT 'general',
  priority   TEXT NOT NULL DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high')),
  status     TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'reviewing', 'closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS ticket_messages (
  id            SERIAL PRIMARY KEY,
  ticket_id     INTEGER NOT NULL REFERENCES support_tickets(id) ON DELETE CASCADE,
  user_id       INTEGER REFERENCES users(id) ON DELETE SET NULL,
  body          TEXT NOT NULL,
  attachment_url TEXT,
  is_staff      BOOLEAN NOT NULL DEFAULT false,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS notifications (
  id         SERIAL PRIMARY KEY,
  user_id    INTEGER REFERENCES users(id) ON DELETE CASCADE,
  title      TEXT NOT NULL,
  body       TEXT,
  read_at    TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS server_status (
  id            SERIAL PRIMARY KEY,
  is_online     BOOLEAN NOT NULL DEFAULT false,
  players_online INTEGER NOT NULL DEFAULT 0,
  max_players   INTEGER NOT NULL DEFAULT 128,
  api_url       TEXT,
  source        TEXT NOT NULL DEFAULT 'manual' CHECK (source IN ('manual', 'api')),
  checked_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS activity_samples (
  id         SERIAL PRIMARY KEY,
  label      TEXT NOT NULL,
  players    INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS shop_items (
  id          SERIAL PRIMARY KEY,
  name        TEXT NOT NULL,
  description TEXT,
  category    TEXT NOT NULL DEFAULT 'item' CHECK (category IN ('vehicle', 'pet', 'item', 'package')),
  price       BIGINT NOT NULL DEFAULT 0,
  image_url   TEXT,
  is_active   BOOLEAN NOT NULL DEFAULT true,
  sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS news (
  id           SERIAL PRIMARY KEY,
  title        TEXT NOT NULL,
  body         TEXT,
  image_url    TEXT,
  published_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS site_settings (
  key        TEXT PRIMARY KEY,
  value      TEXT,
  label      TEXT,
  group_name TEXT NOT NULL DEFAULT 'general'
);

CREATE INDEX IF NOT EXISTS idx_apps_user ON membership_applications(user_id);
CREATE INDEX IF NOT EXISTS idx_apps_status ON membership_applications(status);
CREATE INDEX IF NOT EXISTS idx_tickets_user ON support_tickets(user_id);
CREATE INDEX IF NOT EXISTS idx_msgs_ticket ON ticket_messages(ticket_id);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_players_hours ON players(hours_played DESC);
