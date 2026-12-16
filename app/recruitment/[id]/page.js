import Link from 'next/link';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { notFound } from 'next/navigation';
import {
  User,
  CalendarDays,
  CheckCircle2,
  Users,
  Megaphone,
  LifeBuoy,
  Building2,
  MessageCircle,
} from 'lucide-react';
import { getRecruitmentAd } from '@/lib/data';
import { getCurrentUser } from '@/lib/auth';
import { BackLink } from '@/components/ui';
import RecruitmentApply from '@/components/RecruitmentApply';
import { faNum, formatDate } from '@/lib/utils';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const ad = await getRecruitmentAd(id).catch(() => null);
  return {
    title: ad ? ad.title : 'آگهی عضویت‌گیری',
    description: ad ? ad.description : 'آگهی عضویت‌گیری در شهر اومگا',
  };
}

function clamp(n, min, max) {
  return Math.min(100, Math.max(0, n));
}

function coverImage(url) {
  const fallback = '/images/city-street.jpg';
  if (!url) return fallback;
  try {
    const safe = url.split('?')[0];
    if (safe.startsWith('/images/') && !safe.includes('..') && existsSync(join(process.cwd(), 'public', safe))) {
      return url;
    }
  } catch {
    /* ignore */
  }
  return fallback;
}

export default async function RecruitmentAdPage({ params }) {
  const { id } = await params;
  const [ad, user] = await Promise.all([
    getRecruitmentAd(id),
    getCurrentUser().catch(() => null),
  ]);
  if (!ad) notFound();

  const requirements = (ad.requirements || '')
    .split('\n')
    .map((r) => r.trim())
    .filter(Boolean);
  const capacity = Number(ad.capacity) || 0;
  const filled = Number(ad.filled) || 0;
  const pct = capacity > 0 ? clamp((filled / capacity) * 100, 3, 100) : 0;
  const remaining = capacity > 0 ? capacity - filled : 0;
  const isGang = ad.type === 'gang';
  const groupName = ad.gang_name || ad.department_name || '';

  return (
    <div className="wrap pb-12 pt-6 md:pt-8">
      <BackLink href="/recruitment" label="بازگشت به آگهی‌ها" />

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main column */}
        <div className="lg:col-span-2">
          {/* Cover */}
          <div className="glass relative overflow-hidden rounded-2xl">
            <img
              src={coverImage(ad.image_url)}
              alt={ad.title}
              className="h-52 w-full object-cover md:h-72"
            />
            <span
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-[#060C18] via-[#060C18]/30 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 md:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold backdrop-blur-md ${
                    isGang
                      ? 'border-purple1/40 bg-purple1/20 text-purple1'
                      : 'border-blue1/40 bg-blue1/20 text-blue1'
                  }`}
                >
                  {isGang ? 'گنگ' : 'جاب'}
                </span>
                {ad.status === 'open' && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan1/35 bg-cyan1/15 px-2.5 py-1 text-[10px] font-bold text-cyan1 backdrop-blur-md">
                    در حال جذب
                  </span>
                )}
              </div>
              <h1 className="mt-2.5 text-lg font-extrabold leading-8 text-white md:text-2xl md:leading-10">
                {ad.title}
              </h1>
            </div>
          </div>

          {/* Meta row */}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-[11px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              {isGang ? (
                <Users size={13} className="text-purple1" />
              ) : (
                <Building2 size={13} className="text-blue1" />
              )}
              {groupName ? (
                <>
                  {isGang ? 'گروه' : 'ارگان'}: <span className="text-white">{groupName}</span>
                </>
              ) : (
                'مستقل'
              )}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <User size={13} className="text-cyan1" />
              مسئول: <span className="text-white">{ad.contact_name || '—'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={13} className="text-cyan1" />
              تاریخ انتشار: <span className="text-white">{formatDate(ad.published_at)}</span>
            </span>
          </div>

          {/* Description */}
          <div className="glass mt-4 p-5">
            <h2 className="text-sm font-extrabold text-white">درباره این آگهی</h2>
            <p className="mt-3 text-[13px] leading-8 text-muted">{ad.description}</p>

            {/* Capacity */}
            <div className="mt-6 rounded-2xl border border-white/8 bg-white/[0.02] p-4">
              <div className="mb-2 flex items-center justify-between text-[11px]">
                <span className="text-muted">ظرفیت عضویت</span>
                <span className="font-bold text-white">
                  {faNum(filled)} از {faNum(capacity)} نفر
                </span>
              </div>
              <div
                className="h-2 w-full overflow-hidden rounded-full bg-white/8"
                role="progressbar"
                aria-label="ظرفیت عضویت"
                aria-valuenow={filled}
                aria-valuemin={0}
                aria-valuemax={capacity || 1}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-l from-cyan1 to-blue1"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="mt-2 text-[10px] text-muted/80">
                {remaining > 0
                  ? `${faNum(remaining)} ظرفیت باقی‌مانده برای درخواست`
                  : 'ظرفیت این آگهی تکمیل شده است'}
              </p>
            </div>
          </div>

          {/* Requirements */}
          {requirements.length > 0 && (
            <div className="glass mt-4 p-5">
              <h2 className="text-sm font-extrabold text-white">شرایط عضویت</h2>
              <ul className="mt-3 flex flex-col gap-2.5">
                {requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2.5 text-[13px] leading-7 text-muted">
                    <CheckCircle2 size={16} className="mt-1 shrink-0 text-cyan1" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <div className="glass flex flex-col gap-4 rounded-2xl p-5">
            <div className="flex items-center gap-2">
              <Megaphone size={16} className="text-cyan1" />
              <h2 className="text-sm font-extrabold text-white">عضویت در این آگهی</h2>
            </div>
            <p className="text-[11px] leading-6 text-muted">
              اگر شرایط لازم را دارید، درخواست خود را ثبت کنید تا مسئول مربوطه آن را بررسی کند.
            </p>
            <RecruitmentApply ad={ad} user={user} />

            <div className="hairline" />

            <div>
              <p className="label">مسئول جذب</p>
              <p className="flex items-center gap-2 text-xs font-semibold text-white">
                <User size={14} className="text-cyan1" />
                {ad.contact_name || '—'}
              </p>
            </div>

            <Link
              href="/support"
              className="link-muted inline-flex items-center gap-1.5 text-[11px] font-semibold"
            >
              <LifeBuoy size={13} />
              سؤالی دارید؟ با پشتیبانی در میان بگذارید
            </Link>
            <p className="inline-flex items-center gap-1.5 text-[10px] text-muted/70">
              <MessageCircle size={12} />
              پاسخ نهایی از طریق پنل کاربری اعلام می‌شود.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}