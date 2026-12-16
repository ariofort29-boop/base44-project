import { q, one } from '@/lib/db';
import { requireUser, isAdmin } from '@/lib/auth';
import { handle, ok, fail, str } from '@/lib/api';

export const GET = handle(async () => {
  const user = await requireUser();
  const rows = isAdmin(user)
    ? await q(
        `SELECT t.*, u.username FROM support_tickets t
           LEFT JOIN users u ON u.id = t.user_id
          ORDER BY t.created_at DESC LIMIT 200`
      )
    : await q('SELECT * FROM support_tickets WHERE user_id = $1 ORDER BY created_at DESC', [user.id]);
  return ok({ rows });
});

export const POST = handle(async (req) => {
  const user = await requireUser();
  const body = await req.json().catch(() => ({}));
  const subject = str(body.subject, 140);
  const message = str(body.message, 4000);
  const category = str(body.category, 40) || 'general';
  const attachment = str(body.attachment_url, 500) || null;

  if (subject.length < 4) return fail('موضوع تیکت باید حداقل ۴ کاراکتر باشد.');
  if (message.length < 10) return fail('متن تیکت باید حداقل ۱۰ کاراکتر باشد.');

  const ticket = await one(
    `INSERT INTO support_tickets (user_id, subject, category, priority)
     VALUES ($1,$2,$3,$4) RETURNING *`,
    [user.id, subject, category, ['low', 'normal', 'high'].includes(body.priority) ? body.priority : 'normal']
  );
  await q('INSERT INTO ticket_messages (ticket_id, user_id, body, attachment_url) VALUES ($1,$2,$3,$4)', [
    ticket.id,
    user.id,
    message,
    attachment,
  ]);

  return ok({ ticket });
});
