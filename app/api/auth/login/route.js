import { one } from '@/lib/db';
import { createSession, verifyPassword } from '@/lib/auth';
import { handle, ok, fail, str } from '@/lib/api';

export const POST = handle(async (req) => {
  const body = await req.json().catch(() => ({}));
  const identifier = str(body.identifier, 120);
  const password = typeof body.password === 'string' ? body.password : '';

  if (!identifier || !password) return fail('نام کاربری و رمز عبور را وارد کنید.');

  const user = await one(
    'SELECT id, username, password_hash, role FROM users WHERE lower(username) = lower($1) OR lower(email) = lower($1)',
    [identifier]
  );

  if (!user || !verifyPassword(password, user.password_hash))
    return fail('نام کاربری یا رمز عبور اشتباه است.', 401);

  await createSession(user.id);
  return ok({ user: { id: user.id, username: user.username, role: user.role } });
});
