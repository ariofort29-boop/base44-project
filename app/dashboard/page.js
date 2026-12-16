import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { q } from '@/lib/db';
import { faNum, formatDate, timeAgo } from '@/lib/utils';
import { Avatar, EmptyState, StatCard, StatusPill } from '@/components/ui';
import {
  Bell,
  CalendarDays,
  ChevronLeft,
  ClipboardList,
  LifeBuoy,
  MessageSquarePlus,
  PlusCircle,
  Trophy,
  Users,
} from 'lucide-react';

export const metadata = { title: 'خلاصه پنل کاربری' };

const KIND_LABELS = {
  department: 'ارگان',
  gang: 'گنگ',
  job: 'جاب',
};

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const [appsCount, openTickets, unread, lastApps, lastTickets] = await Promise.all([
    q('SELECT COUNT(*)::int AS c FROM membership_applications WHERE user_id = $1', [user.id]),
    q("SELECT COUNT(*)::int AS c FROM support_tickets WHERE user_id = $1 AND status <> 'closed'", [
      user.id,
    ]),
    q(
      'SELECT COUNT(*)::int AS c FROM notifications WHERE (user_id = $1 OR user_id IS NULL) AND read_at IS NULL',
      [user.id]
    ),
    q(
      'SELECT id, target_name, kind, status, created_at FROM membership_applications WHERE user_id = $1 ORDER BY created_at DESC LIMIT 3',
      [user.id]
    ),
    q(
      'SELECT id, subject, status, updated_at FROM support_tickets WHERE user_id = $1 ORDER BY updated_at DESC LIMIT 3',
      [user.id]
    ),
  ]);

  const displayName = user.display_name || user.username;

  const quickActions = [
    { href: '/departments', label: 'ثبت درخواست ارگان', icon: PlusCircle },
    { href: '/support', label: 'تیکت جدید', icon: MessageSquarePlus },
    { href: '/players', label: 'مشاهده لیدربورد', icon: Trophy },
  ];

  return (
    <div className="grid gap-6">
      {/* Greeting */}
      <div className="flex flex-wrap items-center gap-3">
        <Avatar name={displayName} src={user.avatar_url} size={40} />
        <div>
          <h2 className="text-lg font-extrabold text-white md:text-xl">
            خوش آمدی، {displayName}
          </h2>
          <p className="mt-1 text-xs text-muted">وضعیت حساب و فعالیت‌های اخیرت در اومگا رول‌پلی</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        <StatCard
          label="درخواست‌های عضویت"
          value={faNum(appsCount[0]?.c ?? 0)}
          hint="مجموع درخواست‌های ثبت‌شده"
          icon={ClipboardList}
        />
        <StatCard
          label="تیکت‌های باز"
          value={faNum(openTickets[0]?.c ?? 0)}
          hint="تیکت‌های در انتظار پاسخ"
          color="#69A8FF"
          icon={LifeBuoy}
        />
        <StatCard
          label="اعلان‌های خوانده‌نشده"
          value={faNum(unread[0]?.c ?? 0)}
          hint="پیام‌های جدید اومگا"
          color="#F6D34D"
          icon={Bell}
        />
        <StatCard
          label="تاریخ عضویت"
          value={formatDate(user.created_at)}
          hint="شروع داستان تو در شهر"
          color="#A98AFF"
          icon={CalendarDays}
        />
      </div>

      {/* Quick actions */}
      <div className="glass p-4 md:p-5">
        <p className="mb-3 text-xs font-bold text-white">دسترسی سریع</p>
        <div className="flex flex-wrap gap-2.5">
          {quickActions.map((action) => (
            <Link key={action.href} href={action.href} className="btn btn-ghost btn-sm">
              <action.icon size={14} className="text-cyan1" />
              {action.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Last applications */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold text-white">
              <ClipboardList size={15} className="text-cyan1" />
              آخرین درخواست‌ها
            </h3>
            <Link href="/dashboard/applications" className="link-muted text-xs">
              همه
            </Link>
          </div>

          {lastApps.length ? (
            <div className="glass divide-y divide-white/5">
              {lastApps.map((app) => (
                <Link
                  key={app.id}
                  href="/dashboard/applications"
                  className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-white/[0.03]"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-white">
                      {app.target_name || 'درخواست عضویت'}
                    </p>
                    <p className="mt-1 text-[11px] text-muted">
                      {KIND_LABELS[app.kind] || app.kind} · {timeAgo(app.created_at)}
                    </p>
                  </div>
                  <StatusPill status={app.status} />
                  <ChevronLeft size={14} className="shrink-0 text-muted/60" />
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={ClipboardList}
              title="هنوز درخواستی ثبت نکرده‌ای"
              desc="با انتخاب یکی از ارگان‌ها یا آگهی‌های عضویت، اولین درخواست خود را ثبت کن."
              action={
                <Link href="/departments" className="btn btn-primary btn-sm">
                  مشاهده ارگان‌ها
                </Link>
              }
            />
          )}
        </section>

        {/* Last tickets */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold text-white">
              <LifeBuoy size={15} className="text-blue1" />
              آخرین تیکت‌ها
            </h3>
            <Link href="/dashboard/tickets" className="link-muted text-xs">
              همه
            </Link>
          </div>

          {lastTickets.length ? (
            <div className="glass divide-y divide-white/5">
              {lastTickets.map((ticket) => (
                <Link
                  key={ticket.id}
                  href={`/dashboard/tickets/${ticket.id}`}
                  className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-white/[0.03]"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-white">{ticket.subject}</p>
                    <p className="mt-1 text-[11px] text-muted">
                      #{faNum(ticket.id)} · آخرین به‌روزرسانی {timeAgo(ticket.updated_at)}
                    </p>
                  </div>
                  <StatusPill status={ticket.status} />
                  <ChevronLeft size={14} className="shrink-0 text-muted/60" />
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Users}
              title="تیکتی نداری"
              desc="سؤال، مشکل فنی یا گزارش تخلف؟ یک تیکت برای کادر پشتیبانی اومگا بفرست."
              action={
                <Link href="/support" className="btn btn-primary btn-sm">
                  تیکت جدید
                </Link>
              }
            />
          )}
        </section>
      </div>
    </div>
  );
}