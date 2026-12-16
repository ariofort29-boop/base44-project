import { getCurrentUser } from '@/lib/auth';
import { formatDate } from '@/lib/utils';
import ProfileForm from '@/components/ProfileForm';
import { BadgeCheck, CalendarDays, Mail, UserRound } from 'lucide-react';

export const metadata = { title: 'پروفایل کاربری' };

const ROLE_LABELS = {
  user: 'کاربر',
  staff: 'کادر سرور',
  admin: 'مدیر کل',
};

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const info = [
    { icon: UserRound, label: 'نام کاربری', value: `@${user.username}`, ltr: true },
    { icon: Mail, label: 'ایمیل', value: user.email, ltr: true },
    { icon: BadgeCheck, label: 'نقش', value: ROLE_LABELS[user.role] || user.role },
    { icon: CalendarDays, label: 'تاریخ عضویت', value: formatDate(user.created_at) },
  ];

  return (
    <div className="grid gap-6">
      <div>
        <h2 className="text-lg font-extrabold text-white md:text-xl">پروفایل کاربری</h2>
        <p className="mt-1.5 text-xs leading-6 text-muted">
          اطلاعات نمایشی حساب خود را به‌روز نگه دار؛ کادر سرور هنگام بررسی درخواست‌ها از همین
          مشخصات استفاده می‌کند.
        </p>
      </div>

      <ProfileForm user={user} />

      {/* Read-only info */}
      <div className="glass p-5 md:p-6">
        <p className="mb-4 text-sm font-bold text-white">اطلاعات حساب</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {info.map((row) => (
            <div key={row.label} className="glass-soft flex items-center gap-3 px-4 py-3">
              <row.icon size={15} className="shrink-0 text-cyan1" />
              <div className="min-w-0">
                <p className="text-[10px] text-muted">{row.label}</p>
                <p
                  className="mt-0.5 truncate text-xs font-semibold text-white"
                  dir={row.ltr ? 'ltr' : undefined}
                >
                  {row.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}