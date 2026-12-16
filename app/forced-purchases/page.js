import Link from 'next/link';
import { Search, ShieldAlert, Home, MapPin, ArrowLeft, Coins, CalendarClock, Swords } from 'lucide-react';
import { PageHeader, StatCard, SectionHeading, EmptyState, StatusPill } from '@/components/ui';
import CommunityTabs from '@/components/CommunityTabs';
import { getForcedPurchases, getForcedPurchaseStats } from '@/lib/clans';
import { faNum, formatDateTime } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'خریدهای اجباری',
  description: 'تاریخچه معاملات اجباری خانه‌ها و قلمروها در شهر اومگا با مالک قبلی، مالک جدید و قیمت.',
};

const STATUS_TABS = [
  { key: 'all', label: 'همه' },
  { key: 'completed', label: 'تکمیل‌شده' },
  { key: 'pending', label: 'در انتظار' },
  { key: 'cancelled', label: 'لغوشده' },
];

export default async function ForcedPurchasesPage({ searchParams }) {
  const sp = await searchParams;
  const status = STATUS_TABS.some((t) => t.key === sp?.status) ? sp.status : 'all';
  const q = typeof sp?.q === 'string' ? sp.q : '';

  const [rows, stats] = await Promise.all([
    getForcedPurchases({ search: q, status }),
    getForcedPurchaseStats(),
  ]);

  return (
    <>
      <PageHeader
        kicker="معاملات اجباری"
        title="خریدهای اجباری خانه‌ها"
        desc="فهرست کامل معاملاتی که با حکم مدیریت یا قوانین قلمرو، مالکیت خانه را تغییر داده‌اند."
      >
        <div className="mt-6">
          <CommunityTabs active="forced" />
        </div>
      </PageHeader>

      <section className="wrap py-8 md:py-12">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <StatCard label="کل معاملات" value={faNum(stats?.total)} icon={ShieldAlert} color="#FF5C7A" />
          <StatCard label="حجم کل معاملات" value={faNum(stats?.volume)} icon={Coins} color="#F5C34D" />
          <StatCard label="در انتظار تأیید" value={faNum(stats?.pending)} icon={CalendarClock} color="#588CE2" />
        </div>

        <div className="mt-10">
          <SectionHeading
            kicker="تاریخچه معاملات"
            title="سوابق خرید اجباری"
            desc="هر رکورد مالک قبلی، مالک جدید، خانه، قلمرو، قیمت و وضعیت معامله را نشان می‌دهد."
            action={
              <Link href="/wars" className="btn btn-ghost btn-sm">
                <Swords size={14} /> جنگ‌های کلن‌ها
              </Link>
            }
          />

          <div className="mb-5 flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
            <div className="no-scrollbar flex gap-1.5 overflow-x-auto rounded-2xl border border-white/8 bg-white/[0.03] p-1.5">
              {STATUS_TABS.map((t) => {
                const params = new URLSearchParams();
                if (t.key !== 'all') params.set('status', t.key);
                if (q) params.set('q', q);
                const href = params.toString() ? `/forced-purchases?${params}` : '/forced-purchases';
                return (
                  <Link
                    key={t.key}
                    href={href}
                    className={`shrink-0 rounded-xl px-4 py-2 text-[12px] font-semibold transition-all ${
                      status === t.key
                        ? 'bg-cyan1/15 text-cyan1 shadow-[inset_0_0_0_1px_rgba(117,167,255,0.35)]'
                        : 'text-muted hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {t.label}
                  </Link>
                );
              })}
            </div>

            <form action="/forced-purchases" method="get" className="flex items-center gap-2">
              <input type="hidden" name="status" value={status} />
              <div className="relative flex-1">
                <Search size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  name="q"
                  defaultValue={q}
                  placeholder="جستجوی خانه، قلمرو یا کلن…"
                  className="field pr-9 md:w-60"
                  aria-label="جستجوی معامله"
                />
              </div>
              <button type="submit" className="btn btn-ghost btn-sm">
                جستجو
              </button>
            </form>
          </div>

          {rows.length === 0 ? (
            <EmptyState
              icon={ShieldAlert}
              title="معامله‌ای پیدا نشد"
              desc="فیلترها را تغییر دهید یا عبارت جستجو را پاک کنید."
              action={
                <Link href="/forced-purchases" className="btn btn-ghost btn-sm">
                  نمایش همه معاملات
                </Link>
              }
            />
          ) : (
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {rows.map((f) => (
                <article key={f.id} className="neon-live glass p-4">
                  <div className="flex items-center justify-between gap-2">
                    <StatusPill status={f.status} />
                    <span className="inline-flex items-center gap-1 text-[10px] text-muted">
                      <CalendarClock size={11} /> {formatDateTime(f.purchased_at)}
                    </span>
                  </div>

                  <div className="mt-3.5 flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.02] p-2.5">
                    <div className="min-w-0 flex-1 text-center">
                      <p className="text-[9px] text-muted">مالک قبلی</p>
                      <p className="mt-0.5 truncate text-[12px] font-bold" style={{ color: f.previous_color || '#929DB8' }}>
                        {f.previous_gang_name || f.previous_owner_name || '—'}
                      </p>
                    </div>
                    <ArrowLeft size={14} className="shrink-0 text-cyan1/70" />
                    <div className="min-w-0 flex-1 text-center">
                      <p className="text-[9px] text-muted">مالک جدید</p>
                      <p className="mt-0.5 truncate text-[12px] font-bold" style={{ color: f.new_color || '#75A7FF' }}>
                        {f.new_gang_name || '—'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 space-y-1.5 text-[11px] text-muted">
                    <p className="flex items-center gap-1.5">
                      <Home size={12} className="text-cyan1/80" />
                      <span className="truncate text-white/85">{f.house_name || 'خانه حذف‌شده'}</span>
                      {f.house_number && <span className="text-muted/70">#{f.house_number}</span>}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin size={12} className="text-purple1/80" />
                      {f.territory_name || '—'} {f.territory_zone ? `· ${f.territory_zone}` : f.zone ? `· ${f.zone}` : ''}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-white/8 pt-2.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-yellow1">
                      <Coins size={12} /> {faNum(f.price)}
                    </span>
                    {f.new_gang_name && (
                      <span className="text-[10px] text-muted">
                        کلن درگیر: <b className="text-white/80">{f.new_gang_name}</b>
                      </span>
                    )}
                  </div>

                  {f.notes && <p className="mt-2 line-clamp-2 text-[10px] leading-5 text-muted/80">{f.notes}</p>}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
