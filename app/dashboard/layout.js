import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { Avatar } from '@/components/ui';
import DashboardNav from '@/components/DashboardNav';
import { LogOut } from 'lucide-react';

export const metadata = {
  title: 'پنل کاربری',
};

const ROLE_LABELS = {
  user: 'کاربر',
  staff: 'کادر سرور',
  admin: 'مدیر کل',
};

const ROLE_COLORS = {
  user: '#75A7FF',
  staff: '#8E5BD9',
  admin: '#FF9A5C',
};

export default async function DashboardLayout({ children }) {
  const user = await getCurrentUser();
  if (!user) redirect('/login?next=/dashboard');

  const displayName = user.display_name || user.username;
  const roleLabel = ROLE_LABELS[user.role] || 'کاربر';
  const roleColor = ROLE_COLORS[user.role] || ROLE_COLORS.user;

  return (
    <div className="wrap py-8 md:py-10">
      {/* Header block */}
      <header className="glass mb-6 flex flex-wrap items-center gap-4 p-5 md:p-6">
        <Avatar name={displayName} src={user.avatar_url} size={54} color={roleColor} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="truncate text-lg font-extrabold text-white md:text-xl">{displayName}</h1>
            <span
              className="inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold"
              style={{
                color: roleColor,
                borderColor: `${roleColor}40`,
                background: `${roleColor}14`,
              }}
            >
              {roleLabel}
            </span>
          </div>
          <p className="mt-1 truncate text-xs text-muted" dir="ltr">
            @{user.username}
          </p>
        </div>
        <form action="/api/auth/logout" method="post">
          <button type="submit" className="btn btn-ghost btn-sm text-red1/90">
            <LogOut size={14} />
            خروج از حساب
          </button>
        </form>
      </header>

      {/* Shell */}
      <div className="grid gap-6 lg:grid-cols-[230px_minmax(0,1fr)]">
        <DashboardNav role={user.role} />
        <div className="min-w-0 animate-fadeUp">{children}</div>
      </div>
    </div>
  );
}