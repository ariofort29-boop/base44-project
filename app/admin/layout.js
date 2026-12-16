import { redirect } from 'next/navigation';
import { getCurrentUser, isAdmin } from '@/lib/auth';
import AdminNav from '@/components/admin/AdminNav';

export const metadata = {
  title: 'پنل مدیریت | اومگا رول‌پلی',
};

export default async function AdminLayout({ children }) {
  const user = await getCurrentUser().catch(() => null);
  if (!user) redirect('/login?next=/admin');
  if (!isAdmin(user)) redirect('/dashboard');

  const safeUser = {
    username: user.username,
    display_name: user.display_name,
    avatar_url: user.avatar_url,
    role: user.role,
  };

  return (
    <div className="min-h-dvh md:pr-64">
      <AdminNav user={safeUser} />
      <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 md:px-8 md:pt-10">
        {children}
      </div>
    </div>
  );
}
