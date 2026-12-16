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

-- ============ Clan / territory expansion ============

ALTER TABLE gangs ADD COLUMN IF NOT EXISTS tag TEXT;
ALTER TABLE gangs ADD COLUMN IF NOT EXISTS level INTEGER NOT NULL DEFAULT 1;

ALTER TABLE gang_territories ADD COLUMN IF NOT EXISTS level INTEGER NOT NULL DEFAULT 1;
ALTER TABLE gang_territories ADD COLUMN IF NOT EXISTS power INTEGER NOT NULL DEFAULT 0;
ALTER TABLE gang_territories ADD COLUMN IF NOT EXISTS zone TEXT;

CREATE TABLE IF NOT EXISTS houses (
  id             SERIAL PRIMARY KEY,
  territory_id   INTEGER REFERENCES gang_territories(id) ON DELETE CASCADE,
  owner_gang_id  INTEGER REFERENCES gangs(id) ON DELETE SET NULL,
  name           TEXT NOT NULL,
  house_number   TEXT,
  zone           TEXT,
  power          INTEGER NOT NULL DEFAULT 0,
  price          BIGINT NOT NULL DEFAULT 0,
  status         TEXT NOT NULL DEFAULT 'owned' CHECK (status IN ('owned', 'for_sale', 'seized')),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS territory_ownership (
  id           SERIAL PRIMARY KEY,
  territory_id INTEGER NOT NULL REFERENCES gang_territories(id) ON DELETE CASCADE,
  gang_id      INTEGER REFERENCES gangs(id) ON DELETE SET NULL,
  acquired_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  released_at  TIMESTAMPTZ,
  note         TEXT
);

CREATE TABLE IF NOT EXISTS clan_wars (
  id                SERIAL PRIMARY KEY,
  attacker_gang_id  INTEGER NOT NULL REFERENCES gangs(id) ON DELETE CASCADE,
  defender_gang_id  INTEGER NOT NULL REFERENCES gangs(id) ON DELETE CASCADE,
  territory_id      INTEGER REFERENCES gang_territories(id) ON DELETE SET NULL,
  house_id          INTEGER REFERENCES houses(id) ON DELETE SET NULL,
  scheduled_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  status            TEXT NOT NULL DEFAULT 'scheduled'
                    CHECK (status IN ('scheduled', 'live', 'finished', 'cancelled')),
  attacker_score    INTEGER NOT NULL DEFAULT 0,
  defender_score    INTEGER NOT NULL DEFAULT 0,
  winner_gang_id    INTEGER REFERENCES gangs(id) ON DELETE SET NULL,
  notes             TEXT,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS war_participants (
  id            SERIAL PRIMARY KEY,
  war_id        INTEGER NOT NULL REFERENCES clan_wars(id) ON DELETE CASCADE,
  gang_id       INTEGER NOT NULL REFERENCES gangs(id) ON DELETE CASCADE,
  members_count INTEGER NOT NULL DEFAULT 0,
  score         INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS war_results (
  id              SERIAL PRIMARY KEY,
  war_id          INTEGER NOT NULL REFERENCES clan_wars(id) ON DELETE CASCADE,
  winner_gang_id  INTEGER REFERENCES gangs(id) ON DELETE SET NULL,
  score_attacker  INTEGER NOT NULL DEFAULT 0,
  score_defender  INTEGER NOT NULL DEFAULT 0,
  notes           TEXT,
  recorded_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS forced_purchases (
  id                      SERIAL PRIMARY KEY,
  house_id                INTEGER REFERENCES houses(id) ON DELETE SET NULL,
  previous_owner_gang_id  INTEGER REFERENCES gangs(id) ON DELETE SET NULL,
  new_owner_gang_id       INTEGER REFERENCES gangs(id) ON DELETE SET NULL,
  previous_owner_name     TEXT,
  price                   BIGINT NOT NULL DEFAULT 0,
  purchased_at            TIMESTAMPTZ NOT NULL DEFAULT now(),
  status                  TEXT NOT NULL DEFAULT 'completed'
                          CHECK (status IN ('pending', 'completed', 'cancelled')),
  notes                   TEXT
);

CREATE TABLE IF NOT EXISTS map_layers (
  id         SERIAL PRIMARY KEY,
  name       TEXT NOT NULL,
  kind       TEXT NOT NULL DEFAULT 'clan' CHECK (kind IN ('clan', 'house', 'territory', 'level')),
  color      TEXT NOT NULL DEFAULT '#18D8F2',
  is_visible BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS map_markers (
  id           SERIAL PRIMARY KEY,
  layer_id     INTEGER REFERENCES map_layers(id) ON DELETE CASCADE,
  label        TEXT NOT NULL,
  icon         TEXT NOT NULL DEFAULT 'pin',
  color        TEXT NOT NULL DEFAULT '#18D8F2',
  x            NUMERIC NOT NULL DEFAULT 50,
  y            NUMERIC NOT NULL DEFAULT 50,
  gang_id      INTEGER REFERENCES gangs(id) ON DELETE SET NULL,
  territory_id INTEGER REFERENCES gang_territories(id) ON DELETE SET NULL,
  note         TEXT
);

CREATE INDEX IF NOT EXISTS idx_houses_territory ON houses(territory_id);
CREATE INDEX IF NOT EXISTS idx_houses_owner ON houses(owner_gang_id);
CREATE INDEX IF NOT EXISTS idx_wars_status ON clan_wars(status);
CREATE INDEX IF NOT EXISTS idx_wars_scheduled ON clan_wars(scheduled_at DESC);
CREATE INDEX IF NOT EXISTS idx_forced_purchases_date ON forced_purchases(purchased_at DESC);
