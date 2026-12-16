import { q, one } from './db';

/**
 * آمار کلن‌ها به‌صورت کامل از دیتابیس محاسبه می‌شود:
 * قدرت = مجموع قدرت خانه‌ها + مجموع قدرت قلمروها
 * تعداد خانه‌ها و قلمروها و برد/باخت جنگ‌ها هم از جدول‌های واقعی می‌آید.
 */
const CLAN_STATS = `
WITH house_stats AS (
  SELECT owner_gang_id AS gang_id,
         count(*)::int AS houses,
         COALESCE(sum(power), 0)::int AS house_power
    FROM houses
   GROUP BY owner_gang_id
), terr_stats AS (
  SELECT gang_id,
         count(*)::int AS territories,
         COALESCE(sum(power), 0)::int AS territory_power
    FROM gang_territories
   WHERE gang_id IS NOT NULL
   GROUP BY gang_id
), war_stats AS (
  SELECT g.id AS gang_id,
    (SELECT count(*) FROM clan_wars w
      WHERE w.status = 'finished' AND w.winner_gang_id = g.id)::int AS wins,
    (SELECT count(*) FROM clan_wars w
      WHERE w.status = 'finished'
        AND (w.attacker_gang_id = g.id OR w.defender_gang_id = g.id)
        AND (w.winner_gang_id IS NULL OR w.winner_gang_id <> g.id))::int AS losses
    FROM gangs g
)
SELECT g.id, g.slug, g.name, g.tag, g.leader, g.color, g.logo_url, g.image_url,
       g.description, g.status, g.members_count, g.level,
       COALESCE(h.houses, 0) AS houses,
       COALESCE(t.territories, 0) AS territories,
       (COALESCE(h.house_power, 0) + COALESCE(t.territory_power, 0))::int AS total_power,
       COALESCE(w.wins, 0) AS wins,
       COALESCE(w.losses, 0) AS losses,
       RANK() OVER (
         ORDER BY (COALESCE(h.house_power, 0) + COALESCE(t.territory_power, 0)) DESC,
                  g.members_count DESC
       )::int AS rank
  FROM gangs g
  LEFT JOIN house_stats h ON h.gang_id = g.id
  LEFT JOIN terr_stats t ON t.gang_id = g.id
  LEFT JOIN war_stats w ON w.gang_id = g.id
`;

const SORTS = {
  rank: 'rank ASC, total_power DESC',
  power: 'total_power DESC, rank ASC',
  houses: 'houses DESC, total_power DESC',
  members: 'members_count DESC, total_power DESC',
  wars: 'wins DESC, total_power DESC',
};

export const CLAN_SORT_OPTIONS = [
  { key: 'rank', label: 'رتبه' },
  { key: 'power', label: 'قدرت' },
  { key: 'houses', label: 'خانه‌ها' },
  { key: 'members', label: 'اعضا' },
  { key: 'wars', label: 'بردها' },
];

export async function getClanRanking({ search = '', sort = 'rank', page = 1, perPage = 9 } = {}) {
  const order = SORTS[sort] || SORTS.rank;
  const safePage = Math.max(1, Number(page) || 1);
  const offset = (safePage - 1) * perPage;
  const like = `%${search}%`;

  const rows = await q(
    `SELECT * FROM (${CLAN_STATS}) r
      WHERE ($1 = '' OR r.name ILIKE $2 OR COALESCE(r.leader, '') ILIKE $2
             OR COALESCE(r.tag, '') ILIKE $2)
      ORDER BY ${order}
      LIMIT $3 OFFSET $4`,
    [search, like, perPage, offset]
  );

  const totalRow = await one(
    `SELECT count(*)::int AS total FROM (${CLAN_STATS}) r
      WHERE ($1 = '' OR r.name ILIKE $2 OR COALESCE(r.leader, '') ILIKE $2
             OR COALESCE(r.tag, '') ILIKE $2)`,
    [search, like]
  );

  const total = totalRow?.total || 0;
  return {
    rows,
    total,
    page: safePage,
    perPage,
    pages: Math.max(1, Math.ceil(total / perPage)),
  };
}

export async function getClanTop(limit = 3) {
  return q(`SELECT * FROM (${CLAN_STATS}) r ORDER BY rank ASC LIMIT $1`, [limit]);
}

export async function getClan(slug) {
  return one(`SELECT * FROM (${CLAN_STATS}) r WHERE r.slug = $1`, [slug]);
}

export async function getClanHouses(gangId) {
  return q(
    `SELECT h.*, t.name AS territory_name, t.zone AS territory_zone, t.color AS territory_color
       FROM houses h
       LEFT JOIN gang_territories t ON t.id = h.territory_id
      WHERE h.owner_gang_id = $1
      ORDER BY h.power DESC`,
    [gangId]
  );
}

export async function getClanWars(gangId, limit = 8) {
  return q(
    `SELECT w.*, a.name AS attacker_name, a.color AS attacker_color,
            d.name AS defender_name, d.color AS defender_color,
            win.name AS winner_name,
            t.name AS territory_name, t.zone AS territory_zone,
            h.name AS house_name, h.house_number
       FROM clan_wars w
       JOIN gangs a ON a.id = w.attacker_gang_id
       JOIN gangs d ON d.id = w.defender_gang_id
       LEFT JOIN gangs win ON win.id = w.winner_gang_id
       LEFT JOIN gang_territories t ON t.id = w.territory_id
       LEFT JOIN houses h ON h.id = w.house_id
      WHERE w.attacker_gang_id = $1 OR w.defender_gang_id = $1
      ORDER BY w.scheduled_at DESC
      LIMIT $2`,
    [gangId, limit]
  );
}

/* ---------------- نقشه شهر ---------------- */

export async function getMapData() {
  const [territories, houses, markers, layers, setting] = await Promise.all([
    q(
      `SELECT t.*, g.name AS gang_name, g.slug AS gang_slug, g.color AS gang_color,
              g.logo_url AS gang_logo, g.tag AS gang_tag,
              COALESCE(h.house_count, 0)::int AS house_count,
              COALESCE(h.house_power, 0)::int AS house_power
         FROM gang_territories t
         LEFT JOIN gangs g ON g.id = t.gang_id
         LEFT JOIN (
           SELECT territory_id, count(*)::int AS house_count,
                  COALESCE(sum(power), 0)::int AS house_power
             FROM houses GROUP BY territory_id
         ) h ON h.territory_id = t.id
        ORDER BY t.size DESC`
    ),
    q(
      `SELECT h.id, h.name, h.house_number, h.zone, h.power, h.price, h.status,
              h.territory_id, h.owner_gang_id,
              g.name AS gang_name, g.color AS gang_color,
              t.x AS territory_x, t.y AS territory_y, t.size AS territory_size
         FROM houses h
         LEFT JOIN gangs g ON g.id = h.owner_gang_id
         LEFT JOIN gang_territories t ON t.id = h.territory_id
        ORDER BY h.territory_id, h.id`
    ),
    q(
      `SELECT m.*, g.slug AS gang_slug, g.name AS gang_name
         FROM map_markers m LEFT JOIN gangs g ON g.id = m.gang_id
        ORDER BY m.id`
    ),
    q('SELECT * FROM map_layers ORDER BY sort_order'),
    one("SELECT value FROM site_settings WHERE key = 'map_image_url'"),
  ]);

  return {
    territories,
    houses,
    markers,
    layers,
    mapImage: setting?.value || '',
  };
}

/* ---------------- جنگ‌های کلن‌ها ---------------- */

const WAR_SELECT = `
  SELECT w.*, a.name AS attacker_name, a.color AS attacker_color,
         a.logo_url AS attacker_logo, a.tag AS attacker_tag, a.slug AS attacker_slug,
         d.name AS defender_name, d.color AS defender_color,
         d.logo_url AS defender_logo, d.tag AS defender_tag, d.slug AS defender_slug,
         win.name AS winner_name, win.color AS winner_color,
         t.name AS territory_name, t.zone AS territory_zone, t.color AS territory_color,
         h.name AS house_name, h.house_number
    FROM clan_wars w
    JOIN gangs a ON a.id = w.attacker_gang_id
    JOIN gangs d ON d.id = w.defender_gang_id
    LEFT JOIN gangs win ON win.id = w.winner_gang_id
    LEFT JOIN gang_territories t ON t.id = w.territory_id
    LEFT JOIN houses h ON h.id = w.house_id
`;

export async function getWars({ tab = 'upcoming', search = '' } = {}) {
  const previous = tab === 'previous';
  const statusFilter = previous
    ? "w.status IN ('finished', 'cancelled')"
    : "w.status IN ('scheduled', 'live')";
  const order = previous ? 'w.scheduled_at DESC' : 'w.scheduled_at ASC';

  return q(
    `${WAR_SELECT}
      WHERE ${statusFilter}
        AND ($1 = '' OR a.name ILIKE $2 OR d.name ILIKE $2 OR COALESCE(t.name, '') ILIKE $2)
      ORDER BY ${order}
      LIMIT 60`,
    [search, `%${search}%`]
  );
}

export async function getWar(id) {
  const war = await one(`${WAR_SELECT} WHERE w.id = $1`, [id]);
  if (!war) return null;
  const [participants, results] = await Promise.all([
    q(
      `SELECT p.*, g.name AS gang_name, g.color AS gang_color, g.logo_url
         FROM war_participants p JOIN gangs g ON g.id = p.gang_id
        WHERE p.war_id = $1 ORDER BY p.score DESC`,
      [id]
    ),
    q('SELECT * FROM war_results WHERE war_id = $1 ORDER BY recorded_at DESC', [id]),
  ]);
  return { war, participants, results };
}

export async function getWarStats() {
  return one(`
    SELECT
      (SELECT count(*)::int FROM clan_wars WHERE status IN ('scheduled', 'live')) AS upcoming,
      (SELECT count(*)::int FROM clan_wars WHERE status = 'finished') AS finished,
      (SELECT count(*)::int FROM houses) AS houses,
      (SELECT count(*)::int FROM forced_purchases) AS forced
  `);
}

/* ---------------- خریدهای اجباری ---------------- */

export async function getForcedPurchases({ search = '', status = 'all' } = {}) {
  return q(
    `SELECT f.*,
            h.name AS house_name, h.house_number, h.zone, h.power AS house_power,
            t.name AS territory_name, t.zone AS territory_zone,
            prev.name AS previous_gang_name, prev.color AS previous_color,
            buyer.name AS new_gang_name, buyer.color AS new_color
       FROM forced_purchases f
       LEFT JOIN houses h ON h.id = f.house_id
       LEFT JOIN gang_territories t ON t.id = h.territory_id
       LEFT JOIN gangs prev ON prev.id = f.previous_owner_gang_id
       LEFT JOIN gangs buyer ON buyer.id = f.new_owner_gang_id
      WHERE ($1 = 'all' OR f.status = $1)
        AND ($2 = '' OR COALESCE(h.name, '') ILIKE $3 OR COALESCE(h.house_number, '') ILIKE $3
             OR COALESCE(t.name, '') ILIKE $3 OR COALESCE(prev.name, '') ILIKE $3
             OR COALESCE(buyer.name, '') ILIKE $3 OR COALESCE(f.previous_owner_name, '') ILIKE $3)
      ORDER BY f.purchased_at DESC
      LIMIT 100`,
    [status, search, `%${search}%`]
  );
}

export async function getForcedPurchaseStats() {
  return one(`
    SELECT count(*)::int AS total,
           COALESCE(sum(price), 0)::bigint AS volume,
           (SELECT count(*)::int FROM forced_purchases WHERE status = 'pending') AS pending
      FROM forced_purchases
  `);
}

export async function getClanOverview() {
  return one(`
    SELECT
      (SELECT count(*)::int FROM gangs) AS clans,
      (SELECT count(*)::int FROM gang_territories) AS territories,
      (SELECT count(*)::int FROM houses) AS houses,
      (SELECT COALESCE(sum(power), 0)::int FROM houses) AS house_power
  `);
}
