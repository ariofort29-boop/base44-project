import { q, one } from '@/lib/db';
import { handle, ok, fail, str } from '@/lib/api';

/**
 * Password recovery is handled by the staff through a support ticket,
 * because the project has no outbound mail provider configured yet.
 */
export const POST = handle(async (req) => {
  const body = await req.json().catch(() => ({}));
  const identifier = str(body.identifier, 120);
  if (!identifier) return fail('نام کاربری یا ایمیل حساب را وارد کنید.');

  const user = await one(
    'SELECT id, username FROM users WHERE lower(username) = lower($1) OR lower(email) = lower($1)',
    [identifier]
  );

  if (!user) return ok({ created: false });

  const ticket = await one(
    `INSERT INTO support_tickets (user_id, subject, category, priority)
     VALUES ($1, $2, 'password-reset', 'high') RETURNING id`,
    [user.id, 'درخواست بازیابی رمز عبور']
  );
  await q(
    `INSERT INTO ticket_messages (ticket_id, user_id, body)
     VALUES ($1, $2, $3)`,
    [ticket.id, user.id, 'درخواست بازیابی رمز عبور از طریق فرم فراموشی رمز ثبت شد.']
  );

  return ok({ created: true, ticketId: ticket.id });
});
