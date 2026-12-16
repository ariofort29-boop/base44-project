import { q, one } from '@/lib/db';
import { requireUser } from '@/lib/auth';
import { handle, ok, fail, str } from '@/lib/api';

export const PATCH = handle(async (req) => {
  const user = await requireUser();
  const body = await req.json().catch(() => ({}));

  const displayName = str(body.display_name, 60);
  const avatarUrl = str(body.avatar_url, 500);
  const bio = str(body.bio, 500);
  const discord = str(body.discord, 60);
  const playerUid = str(body.player_uid, 40);

  if (!displayName) return fail('نام نمایشی نمی‌تواند خالی باشد.');

  const row = await one(
    `UPDATE users SET display_name = $2, avatar_url = $3, bio = $4, discord = $5, player_uid = $6
      WHERE id = $1
      RETURNING id, username, email, display_name, avatar_url, role, player_uid, bio, discord, created_at`,
    [user.id, displayName, avatarUrl || null, bio || null, discord || null, playerUid || null]
  );
  return ok({ user: row });
});
