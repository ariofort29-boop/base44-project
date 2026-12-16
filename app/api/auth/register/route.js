import { q, one } from '@/lib/db';
import { createSession, hashPassword } from '@/lib/auth';
import { handle, ok, fail, str, EMAIL_RE } from '@/lib/api';

export const POST = handle(async (req) => {
  const body = await req.json().catch(() => ({}));
  const username = str(body.username, 40);
  const email = str(body.email, 120).toLowerCase();
  const password = typeof body.password === 'string' ? body.password : '';
  const playerUid = str(body.player_uid, 40);

  if (!/^[a-zA-Z0-9_.]{3,24}$/.test(username))
    return fail('نام کاربری باید ۳ تا ۲۴ کاراکتر انگلیسی، عدد، نقطه یا زیرخط باشد.');
  if (!EMAIL_RE.test(email)) return fail('ایمیل معتبر نیست.');
  if (password.length < 8) return fail('رمز عبور باید حداقل ۸ کاراکتر باشد.');

  const exists = await one('SELECT id FROM users WHERE lower(username) = lower($1) OR lower(email) = $2', [
    username,
    email,
  ]);
  if (exists) return fail('کاربری با این نام کاربری یا ایمیل از قبل ثبت شده است.', 409);

  const user = await one(
    `INSERT INTO users (username, email, password_hash, display_name, player_uid, role)
     VALUES ($1, $2, $3, $1, $4, 'user')
     RETURNING id, username, role`,
    [username, email, hashPassword(password), playerUid || null]
  );

  await q('INSERT INTO notifications (user_id, title, body) VALUES ($1, $2, $3)', [
    user.id,
    'خوش آمدید به اومگا رول‌پلی',
    'حساب شما ساخته شد. از پنل کاربری می‌توانید درخواست عضویت ارگان ثبت کنید.',
  ]);

  await createSession(user.id);
  return ok({ user });
});
