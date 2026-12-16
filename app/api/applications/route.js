import { q, one } from '@/lib/db';
import { requireUser } from '@/lib/auth';
import { handle, ok, fail, str } from '@/lib/api';

export const GET = handle(async () => {
  const user = await requireUser();
  const rows = await q(
    `SELECT a.*, d.name_fa AS department_name, d.color AS department_color, r.title AS ad_title
       FROM membership_applications a
       LEFT JOIN departments d ON d.id = a.department_id
       LEFT JOIN recruitment_ads r ON r.id = a.recruitment_id
      WHERE a.user_id = $1
      ORDER BY a.created_at DESC`,
    [user.id]
  );
  return ok({ rows });
});

export const POST = handle(async (req) => {
  const user = await requireUser();
  const body = await req.json().catch(() => ({}));
  const username = str(body.username, 40) || user.username;
  const playerUid = str(body.player_uid, 40);
  const message = str(body.message, 2000);
  const kind = ['department', 'gang', 'job'].includes(body.kind) ? body.kind : 'department';
  const departmentId = body.department_id ? Number(body.department_id) : null;
  const recruitmentId = body.recruitment_id ? Number(body.recruitment_id) : null;

  if (!playerUid) return fail('شناسه کاربری در سرور الزامی است.');
  if (message.length < 10) return fail('توضیحات درخواست باید حداقل ۱۰ کاراکتر باشد.');
  if (kind === 'department' && !departmentId) return fail('ارگان مورد نظر را انتخاب کنید.');
  if (kind !== 'department' && !recruitmentId) return fail('آگهی مورد نظر را انتخاب کنید.');

  const open = await one(
    `SELECT id FROM membership_applications
      WHERE user_id = $1 AND status IN ('pending','reviewing')
        AND (($2::int IS NOT NULL AND department_id = $2) OR ($3::int IS NOT NULL AND recruitment_id = $3))
      LIMIT 1`,
    [user.id, departmentId, recruitmentId]
  );
  if (open) return fail('شما یک درخواست در حال بررسی برای این مورد دارید.', 409);

  let targetName = '';
  if (departmentId) {
    const d = await one('SELECT name_fa FROM departments WHERE id = $1', [departmentId]);
    if (!d) return fail('ارگان یافت نشد.', 404);
    targetName = d.name_fa;
  } else {
    const ad = await one('SELECT title FROM recruitment_ads WHERE id = $1', [recruitmentId]);
    if (!ad) return fail('آگهی یافت نشد.', 404);
    targetName = ad.title;
  }

  const row = await one(
    `INSERT INTO membership_applications
       (user_id, department_id, recruitment_id, username, player_uid, kind, target_name, message)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
    [user.id, departmentId, recruitmentId, username, playerUid, kind, targetName, message]
  );

  await q('INSERT INTO notifications (user_id, title, body) VALUES ($1,$2,$3)', [
    user.id,
    'درخواست عضویت ثبت شد',
    `درخواست شما برای «${targetName}» ثبت شد و در انتظار بررسی است.`,
  ]);

  return ok({ row });
});
