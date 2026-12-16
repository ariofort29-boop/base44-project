import Link from 'next/link';
import { one, q } from '@/lib/db';
import { StatCard } from '@/components/ui';
import { faNum, statusMeta, timeAgo } from '@/lib/utils';
import {
  Users,
  Gamepad2,
  Skull,
  ClipboardList,
  LifeBuoy,
  Images,
  Megaphone,
  Shield,
  MapPin,
  Newspaper,
  Activity,
  Settings,
  ArrowLeft,
  ChevronLeft,
  Home,
  Swords,
  ShieldAlert,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

function QuickLink({ href, label, icon: Icon }) {
  return (
    <Link
      href={href}
      className="glass-soft group flex items-center justify-between gap-2 px-4 py-3.5 text-[13px] font-semibold text-white/85 transition-colors hover:border-cyan1/40 hover:text-cyan1"
    >
      <span className="flex items-center gap-2.5">
        <Icon size={16} className="text-muted transition-colors group-hover:text-cyan1" />
        {label}
      </span>
      <ChevronLeft size={14} className="text-muted/50 transition-transform group-hover:-translate-x-0.5" />
    </Link>
  );
}

export default async function AdminDashboard() {
  const stats = await one(`SELECT
      (SELECT COUNT(*)::int FROM users) AS users_count,
      (SELECT COUNT(*)::int FROM players) AS players_count,
      (SELECT COUNT(*)::int FROM gangs) AS gangs_count,
      (SELECT COUNT(*)::int FROM membership_applications WHERE status = 'pending') AS pending_apps,
      (SELECT COUNT(*)::int FROM support_tickets WHERE status <> 'closed') AS open_tickets,
      (SELECT COUNT(*)::int FROM gallery) AS gallery_count,
      (SELECT COUNT(*)::int FROM recruitment_ads WHERE status = 'open') AS active_ads,
      (SELECT COUNT(*)::int FROM houses) AS houses_count,
      (SELECT COUNT(*)::int FROM clan_wars WHERE status IN ('scheduled', 'live')) AS wars_count,
      (SELECT COUNT(*)::int FROM forced_purchases) AS forced_count
  `);

  const [activity, latestApps, latestTickets] = await Promise.all([
    q('SELECT label, players FROM activity_samples ORDER BY id ASC LIMIT 7'),
    q(`SELECT id, username, target_name, kind, status, created_at
         FROM membership_applications ORDER BY created_at DESC LIMIT 6`),
    q(`SELECT t.id, t.subject, t.status, t.updated_at, u.username
         FROM support_tickets t JOIN users u ON u.id = t.user_id
        ORDER BY t.updated_at DESC LIMIT 6`),
  ]);

  const maxPlayers = Math.max(1, ...activity.map((a) => Number(a.players) || 0));

  const statCards = [
    { label: 'کل کاربران', value: faNum(stats?.users_count), icon: Users, color: '#18D8F2' },
    { label: 'بازیکنان', value: faNum(stats?.players_count), icon: Gamepad2, color: '#69A8FF' },
    { label: 'گنگ‌ها', value: faNum(stats?.gangs_count), icon: Skull, color: '#A98AFF' },
    { label: 'درخواست‌های در انتظار', value: faNum(stats?.pending_apps), icon: ClipboardList, color: '#F6D34D' },
    { label: 'تیکت‌های باز', value: faNum(stats?.open_tickets), icon: LifeBuoy, color: '#FF984D' },
    { label: 'تصاویر گالری', value: faNum(stats?.gallery_count), icon: Images, color: '#FF6687' },
    { label: 'آگهی‌های فعال', value: faNum(stats?.active_ads), icon: Megaphone, color: '#18D8F2' },
    { label: 'خانه‌های شهر', value: faNum(stats?.houses_count), icon: Home, color: '#69A8FF' },
    { label: 'جنگ‌های پیش‌رو', value: faNum(stats?.wars_count), icon: Swords, color: '#F6D34D' },
    { label: 'خریدهای اجباری', value: faNum(stats?.forced_count), icon: ShieldAlert, color: '#FF6687' },
  ];

  return (
    <div className="space-y-8">
      {/* عنوان */}
      <header>
        <span className="kicker">Omega RolePlay</span>
        <h1 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">داشبورد مدیریت</h1>
        <p className="mt-2 max-w-xl text-[13px] leading-7 text-muted">
          نمای کلی وضعیت سرور، کاربران و فعالیت‌های اومگا در یک نگاه.
        </p>
      </header>

      {/* آمار */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
        {statCards.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* نمودار فعالیت */}
      <section className="glass p-5 md:p-6">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="text-sm font-extrabold text-white md:text-base">فعالیت ۷ روز گذشته</h2>
            <p className="mt-1.5 text-[11px] text-muted">میانگین بازیکنان آنلاین در هر روز</p>
          </div>
          <span className="text-[11px] text-muted">حداکثر: {faNum(maxPlayers)} بازیکن</span>
        </div>
        <div className="no-scrollbar flex items-end justify-between gap-2 overflow-x-auto pb-1 md:gap-4">
          {activity.map((a) => {
            const h = Math.max(6, Math.round((Number(a.players) / maxPlayers) * 140));
            return (
              <div key={a.label} className="flex w-full min-w-[42px] flex-col items-center gap-2">
                <span className="text-[10px] font-bold text-cyan1">{faNum(a.players)}</span>
                <div className="flex h-[150px] w-full items-end">
                  <div
                    className="w-full rounded-t-lg"
                    style={{
                      height: `${h}px`,
                      background: 'linear-gradient(180deg, #18D8F2, rgba(105,168,255,0.35))',
                      boxShadow: '0 -6px 24px -8px rgba(24,216,242,0.7)',
                    }}
                  />
                </div>
                <span className="whitespace-nowrap text-[10px] text-muted">{a.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* آخرین درخواست‌ها + آخرین تیکت‌ها */}
      <div className="grid gap-6 lg:grid-cols-5">
        <section className="glass overflow-hidden lg:col-span-3">
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] p-4 md:p-5">
            <div>
              <h2 className="text-sm font-extrabold text-white md:text-base">آخرین درخواست‌های عضویت</h2>
              <p className="mt-1 text-[11px] text-muted">جدیدترین فرم‌های ارسالی کاربران</p>
            </div>
            <Link href="/admin/applications" className="btn btn-ghost btn-sm">
              همه
              <ArrowLeft size={13} />
            </Link>
          </div>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>کاربر</th>
                  <th>مقصد</th>
                  <th>وضعیت</th>
                  <th>تاریخ</th>
                </tr>
              </thead>
              <tbody>
                {latestApps.map((app) => (
                  <tr key={app.id} className="transition-colors hover:bg-white/[0.02]">
                    <td className="font-semibold text-white/90">{app.username}</td>
                    <td className="text-white/80">{app.target_name || '—'}</td>
                    <td>
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold"
                        style={{
                          color: statusMeta(app.status).color,
                          borderColor: `${statusMeta(app.status).color}40`,
                          background: `${statusMeta(app.status).color}14`,
                        }}
                      >
                        {statusMeta(app.status).label}
                      </span>
                    </td>
                    <td className="text-muted">{timeAgo(app.created_at)}</td>
                  </tr>
                ))}
                {latestApps.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-xs text-muted">
                      هنوز درخواستی ثبت نشده است.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="glass p-4 md:p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-extrabold text-white md:text-base">آخرین تیکت‌ها</h2>
              <p className="mt-1 text-[11px] text-muted">پشتیبانی اخیر کاربران</p>
            </div>
            <Link href="/admin/tickets" className="btn btn-ghost btn-sm">
              همه
              <ArrowLeft size={13} />
            </Link>
          </div>
          <ul className="space-y-2">
            {latestTickets.map((t) => (
              <li key={t.id}>
                <Link
                  href="/admin/tickets"
                  className="glass-soft flex items-center justify-between gap-3 px-3.5 py-3 transition-colors hover:border-cyan1/40"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-white/90">{t.subject}</p>
                    <p className="mt-1 text-[10px] text-muted">
                      @{t.username} · {timeAgo(t.updated_at)}
                    </p>
                  </div>
                  <span
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold"
                    style={{
                      color: statusMeta(t.status).color,
                      borderColor: `${statusMeta(t.status).color}40`,
                      background: `${statusMeta(t.status).color}14`,
                    }}
                  >
                    {statusMeta(t.status).label}
                  </span>
                </Link>
              </li>
            ))}
            {latestTickets.length === 0 && (
              <li className="py-8 text-center text-xs text-muted">تیکت ثبت نشده است.</li>
            )}
          </ul>
        </section>
      </div>

      {/* دسترسی سریع */}
      <section>
        <h2 className="mb-4 text-sm font-extrabold text-white md:text-base">دسترسی سریع</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
          <QuickLink href="/admin/users" label="کاربران" icon={Users} />
          <QuickLink href="/admin/applications" label="درخواست‌های عضویت" icon={ClipboardList} />
          <QuickLink href="/admin/departments" label="ارگان‌ها" icon={Shield} />
          <QuickLink href="/admin/recruitment" label="آگهی‌ها" icon={Megaphone} />
          <QuickLink href="/admin/gangs" label="گنگ‌ها" icon={Skull} />
          <QuickLink href="/admin/houses" label="خانه‌ها" icon={Home} />
          <QuickLink href="/admin/territories" label="قلمروها" icon={MapPin} />
          <QuickLink href="/admin/map" label="مدیریت نقشه" icon={MapPin} />
          <QuickLink href="/admin/wars" label="جنگ‌ها" icon={Swords} />
          <QuickLink href="/admin/forced-purchases" label="خریدهای اجباری" icon={ShieldAlert} />
          <QuickLink href="/admin/players" label="بازیکنان" icon={Gamepad2} />
          <QuickLink href="/admin/gallery" label="گالری" icon={Images} />
          <QuickLink href="/admin/tickets" label="تیکت‌ها" icon={LifeBuoy} />
          <QuickLink href="/admin/news" label="اخبار" icon={Newspaper} />
          <QuickLink href="/admin/status" label="وضعیت سرور" icon={Activity} />
          <QuickLink href="/admin/settings" label="تنظیمات" icon={Settings} />
        </div>
      </section>
    </div>
  );
}