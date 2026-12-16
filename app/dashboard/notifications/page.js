import { getCurrentUser } from '@/lib/auth';
import { q } from '@/lib/db';
import NotificationsList from '@/components/NotificationsList';

export const metadata = { title: 'اعلان‌ها' };

export default async function NotificationsPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const rows = await q(
    `SELECT id, title, body, read_at, created_at FROM notifications
      WHERE user_id = $1 OR user_id IS NULL
      ORDER BY created_at DESC LIMIT 50`,
    [user.id]
  );

  return (
    <div className="grid gap-6">
      <div>
        <h2 className="text-lg font-extrabold text-white md:text-xl">اعلان‌ها</h2>
        <p className="mt-1.5 text-xs leading-6 text-muted">
          آخرین خبرها و پیام‌های اومگا رول‌پلی برای تو.
        </p>
      </div>

      <NotificationsList rows={rows} />
    </div>
  );
}