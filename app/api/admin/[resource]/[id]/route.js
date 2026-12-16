import { q } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { handle, ok, fail } from '@/lib/api';
import { RESOURCES, coerce } from '@/lib/adminResources';

export const PATCH = handle(async (req, { params }) => {
  await requireAdmin();
  const { resource, id } = await params;
  const config = RESOURCES[resource];
  if (!config) return fail('منبع نامعتبر است.', 404);

  const body = await req.json().catch(() => ({}));
  const sets = [];
  const vals = [];
  for (const [col, type] of Object.entries(config.fields)) {
    if (Object.prototype.hasOwnProperty.call(body, col)) {
      const value = coerce(type, body[col]);
      // A cleared optional input is left untouched rather than written as NULL.
      if (value === null) continue;
      vals.push(value);
      sets.push(`${col} = $${vals.length}`);
    }
  }
  if (!sets.length) return fail('تغییری ارسال نشده است.');
  vals.push(id);

  const rows = await q(
    `UPDATE ${config.table} SET ${sets.join(', ')} WHERE id = $${vals.length} RETURNING *`,
    vals
  );
  if (!rows.length) return fail('رکورد یافت نشد.', 404);
  return ok({ row: rows[0] });
});

export const DELETE = handle(async (req, { params }) => {
  const admin = await requireAdmin();
  const { resource, id } = await params;
  const config = RESOURCES[resource];
  if (!config) return fail('منبع نامعتبر است.', 404);

  if (resource === 'users' && String(admin.id) === String(id))
    return fail('حذف حساب خودتان از این پنل مجاز نیست.', 400);

  const rows = await q(`DELETE FROM ${config.table} WHERE id = $1 RETURNING id`, [id]);
  if (!rows.length) return fail('رکورد یافت نشد.', 404);
  return ok({ deleted: rows[0].id });
});
