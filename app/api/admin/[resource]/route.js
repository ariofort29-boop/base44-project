import { q } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { handle, ok, fail } from '@/lib/api';
import { RESOURCES, coerce } from '@/lib/adminResources';

export const GET = handle(async (req, { params }) => {
  await requireAdmin();
  const { resource } = await params;
  const config = RESOURCES[resource];
  if (!config) return fail('منبع نامعتبر است.', 404);
  const rows = await q(`SELECT * FROM ${config.table} ORDER BY ${config.order} LIMIT 300`);
  return ok({ rows });
});

export const POST = handle(async (req, { params }) => {
  await requireAdmin();
  const { resource } = await params;
  const config = RESOURCES[resource];
  if (!config) return fail('منبع نامعتبر است.', 404);

  const body = await req.json().catch(() => ({}));
  const cols = [];
  const vals = [];
  for (const [col, type] of Object.entries(config.fields)) {
    if (Object.prototype.hasOwnProperty.call(body, col)) {
      const value = coerce(type, body[col]);
      // Empty optional inputs are skipped so the column keeps its DB default
      // instead of violating a NOT NULL constraint.
      if (value === null || value === '') continue;
      cols.push(col);
      vals.push(value);
    }
  }
  if (!cols.length) return fail('داده‌ای برای ذخیره ارسال نشده است.');

  const placeholders = cols.map((_, i) => `$${i + 1}`).join(', ');
  const rows = await q(
    `INSERT INTO ${config.table} (${cols.join(', ')}) VALUES (${placeholders}) RETURNING *`,
    vals
  );
  return ok({ row: rows[0] });
});
