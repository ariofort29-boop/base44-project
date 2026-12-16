import { q, one } from './db';

export async function getSettings() {
  const rows = await q('SELECT key, value FROM site_settings');
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}

export async function getDepartments() {
  return q('SELECT * FROM departments ORDER BY sort_order');
}

export async function getGangs() {
  return q('SELECT * FROM gangs ORDER BY members_count DESC');
}

export async function getTerritories() {
  return q(
    `SELECT t.*, g.name AS gang_name, g.slug AS gang_slug
       FROM gang_territories t LEFT JOIN gangs g ON g.id = t.gang_id
      ORDER BY t.size DESC`
  );
}

export async function getRecruitmentAds({ type, search } = {}) {
  const where = ["r.status = 'open'"];
  const params = [];
  if (type === 'gang' || type === 'job') {
    params.push(type);
    where.push(`r.type = $${params.length}`);
  }
  if (search) {
    params.push(`%${search}%`);
    where.push(`(r.title ILIKE $${params.length} OR r.description ILIKE $${params.length})`);
  }
  return q(
    `SELECT r.*, g.name AS gang_name, g.color AS gang_color, g.tag AS gang_tag,
            d.name_fa AS department_name, d.name_en AS department_name_en,
            d.color AS department_color, d.icon AS department_icon
       FROM recruitment_ads r
       LEFT JOIN gangs g ON g.id = r.gang_id
       LEFT JOIN departments d ON d.id = r.department_id
      WHERE ${where.join(' AND ')}
      ORDER BY published_at DESC`,
    params
  );
}

export async function getRecruitmentAd(id) {
  return one(
    `SELECT r.*, g.name AS gang_name, g.color AS gang_color, d.name_fa AS department_name
       FROM recruitment_ads r
       LEFT JOIN gangs g ON g.id = r.gang_id
       LEFT JOIN departments d ON d.id = r.department_id
      WHERE r.id = $1`,
    [id]
  );
}

export async function getPlayers({ search, gangId, departmentId, sort = 'hours' } = {}) {
  const where = ['1=1'];
  const params = [];
  if (search) {
    params.push(`%${search}%`);
    where.push(`(p.character_name ILIKE $${params.length} OR p.player_uid ILIKE $${params.length})`);
  }
  if (gangId) {
    params.push(gangId);
    where.push(`p.gang_id = $${params.length}`);
  }
  if (departmentId) {
    params.push(departmentId);
    where.push(`p.department_id = $${params.length}`);
  }
  const order =
    sort === 'level'
      ? 'p.level DESC'
      : sort === 'wealth'
        ? 'p.wealth DESC'
        : sort === 'events'
          ? 'p.events_joined DESC'
          : 'p.hours_played DESC';
  return q(
    `SELECT p.*, g.name AS gang_name, g.color AS gang_color, d.name_fa AS department_name
       FROM players p
       LEFT JOIN gangs g ON g.id = p.gang_id
       LEFT JOIN departments d ON d.id = p.department_id
      WHERE ${where.join(' AND ')}
      ORDER BY ${order}
      LIMIT 100`,
    params
  );
}

export async function getPlayer(uid) {
  return one(
    `SELECT p.*, g.name AS gang_name, g.color AS gang_color, d.name_fa AS department_name
       FROM players p
       LEFT JOIN gangs g ON g.id = p.gang_id
       LEFT JOIN departments d ON d.id = p.department_id
      WHERE p.player_uid = $1 OR p.id::text = $1`,
    [uid]
  );
}

export async function getGallery({ category } = {}) {
  if (category && category !== 'all') {
    return q('SELECT * FROM gallery WHERE category = $1 ORDER BY created_at DESC', [category]);
  }
  return q('SELECT * FROM gallery ORDER BY created_at DESC');
}

export async function getShopItems({ category } = {}) {
  if (category && category !== 'all') {
    return q('SELECT * FROM shop_items WHERE is_active = true AND category = $1 ORDER BY sort_order', [
      category,
    ]);
  }
  return q('SELECT * FROM shop_items WHERE is_active = true ORDER BY sort_order');
}

export async function getServerStatus() {
  const status = await one('SELECT * FROM server_status ORDER BY id DESC LIMIT 1');
  const samples = await q('SELECT label, players FROM activity_samples ORDER BY id');
  return { status, samples };
}

export async function getNews(limit = 3) {
  return q('SELECT * FROM news ORDER BY published_at DESC LIMIT $1', [limit]);
}

export async function getStats() {
  const row = await one(`
    SELECT
      (SELECT count(*) FROM players)::int AS players,
      (SELECT count(*) FROM gangs)::int AS gangs,
      (SELECT count(*) FROM departments)::int AS departments,
      (SELECT count(*) FROM gallery)::int AS gallery,
      (SELECT count(*) FROM recruitment_ads WHERE status = 'open')::int AS ads
  `);
  return row;
}
