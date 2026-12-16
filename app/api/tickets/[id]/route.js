import { q, one } from '@/lib/db';
import { requireUser, isAdmin } from '@/lib/auth';
import { handle, ok, fail, str } from '@/lib/api';

async function loadTicket(id, user) {
  const ticket = await one('SELECT * FROM support_tickets WHERE id = $1', [id]);
  if (!ticket) throw Object.assign(new Error('تیکت یافت نشد.'), { status: 404 });
  if (!isAdmin(user) && ticket.user_id !== user.id)
    throw Object.assign(new Error('دسترسی به این تیکت مجاز نیست.'), { status: 403 });
  return ticket;
}

export const GET = handle(async (req, { params }) => {
  const user = await requireUser();
  const { id } = await params;
  const ticket = await loadTicket(id, user);
  const messages = await q(
    `SELECT m.*, u.username, u.display_name FROM ticket_messages m
       LEFT JOIN users u ON u.id = m.user_id
      WHERE m.ticket_id = $1 ORDER BY m.created_at ASC`,
    [id]
  );
  return ok({ ticket, messages });
});

export const POST = handle(async (req, { params }) => {
  const user = await requireUser();
  const { id } = await params;
  const ticket = await loadTicket(id, user);
  if (ticket.status === 'closed') return fail('این تیکت بسته شده است.', 400);

  const body = await req.json().catch(() => ({}));
  const text = str(body.body, 4000);
  if (text.length < 2) return fail('متن پیام خیلی کوتاه است.');

  const msg = await one(
    `INSERT INTO ticket_messages (ticket_id, user_id, body, attachment_url, is_staff)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [id, user.id, text, str(body.attachment_url, 500) || null, isAdmin(user)]
  );
  await q(
    `UPDATE support_tickets SET updated_at = now(),
       status = CASE WHEN status = 'open' AND $2 THEN 'reviewing' ELSE status END
     WHERE id = $1`,
    [id, isAdmin(user)]
  );
  return ok({ message: msg });
});

export const PATCH = handle(async (req, { params }) => {
  const user = await requireUser();
  const { id } = await params;
  const ticket = await loadTicket(id, user);
  const body = await req.json().catch(() => ({}));

  if (isAdmin(user) && ['open', 'reviewing', 'closed'].includes(body.status)) {
    const rows = await q(
      'UPDATE support_tickets SET status = $2, updated_at = now() WHERE id = $1 RETURNING *',
      [id, body.status]
    );
    return ok({ ticket: rows[0] });
  }
  if (ticket.user_id === user.id && body.status === 'closed') {
    const rows = await q(
      "UPDATE support_tickets SET status = 'closed', updated_at = now() WHERE id = $1 RETURNING *",
      [id]
    );
    return ok({ ticket: rows[0] });
  }
  return fail('امکان تغییر وضعیت این تیکت را ندارید.', 403);
});
