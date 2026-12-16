import { q } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { handle, ok, fail } from '@/lib/api';

/** ذخیره تصویر نقشه شهر در site_settings (کلید map_image_url) */
export const POST = handle(async (req) => {
  await requireAdmin();
  const body = await req.json().catch(() => ({}));
  if (!Object.prototype.hasOwnProperty.call(body, 'map_image_url'))
    return fail('داده‌ای ارسال نشده است.');

  const url = typeof body.map_image_url === 'string' ? body.map_image_url.trim().slice(0, 2000) : '';
  const rows = await q(
    `INSERT INTO site_settings (key, value, label, group_name)
     VALUES ('map_image_url', $1, 'تصویر نقشه شهر', 'map')
     ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value
     RETURNING key, value`,
    [url]
  );
  return ok({ row: rows[0] });
});
