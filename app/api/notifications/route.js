import { q } from '@/lib/db';
import { requireUser } from '@/lib/auth';
import { handle, ok } from '@/lib/api';

export const GET = handle(async () => {
  const user = await requireUser();
  const rows = await q(
    `SELECT * FROM notifications
      WHERE user_id = $1 OR user_id IS NULL
      ORDER BY created_at DESC LIMIT 50`,
    [user.id]
  );
  return ok({ rows });
});

export const POST = handle(async () => {
  const user = await requireUser();
  await q(
    'UPDATE notifications SET read_at = now() WHERE read_at IS NULL AND (user_id = $1 OR user_id IS NULL)',
    [user.id]
  );
  return ok({});
});
