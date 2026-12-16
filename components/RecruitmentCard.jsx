'use client';

import Link from 'next/link';
import { User, CalendarDays, ListChecks } from 'lucide-react';
import { faNum, formatDate } from '@/lib/utils';

function clamp(n, min, max) {
  return Math.min(100, Math.max(0, n));
}

const FALLBACK_IMAGE = '/images/city-street.jpg';

export default function RecruitmentCard({ ad, onApply }) {
  const capacity = Number(ad.capacity) || 0;
  const filled = Number(ad.filled) || 0;
  const pct = capacity > 0 ? clamp((filled / capacity) * 100, 3, 100) : 0;
  const remaining = capacity > 0 ? capacity - filled : 0;
  const requirements = (ad.requirements || '')
    .split('\n')
    .map((r) => r.trim())
    .filter(Boolean);
  const groupName = ad.gang_name || ad.department_name || '';
  const isGang = ad.type === 'gang';

  return (
    <article className="glass group flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
      {/* Cover */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={ad.image_url || FALLBACK_IMAGE}
          alt={ad.title}
          className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            if (e.currentTarget.src !== FALLBACK_IMAGE) {
              e.currentTarget.src = FALLBACK_IMAGE;
            }
          }}
        />
        <span
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-[#070B16] via-[#070B16]/35 to-transparent"
        />
        <span
          className={`absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold backdrop-blur-md ${
            isGang
              ? 'border-purple1/35 bg-purple1/15 text-purple1'
              : 'border-blue1/35 bg-blue1/15 text-blue1'
          }`}
        >
          {isGang ? 'گنگ' : 'جاب'}
        </span>
        {groupName && (
          <span className="absolute bottom-2.5 right-3 max-w-[85%] truncate text-[11px] font-semibold text-white/85">
            {groupName}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-1 text-sm font-extrabold text-white md:text-base">{ad.title}</h3>
        <p className="mt-2 line-clamp-2 text-xs leading-6 text-muted">{ad.description}</p>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] text-muted">
          {requirements.length > 0 && (
            <span className="inline-flex items-center gap-1">
              <ListChecks size={12} className="text-cyan1" />
              {faNum(requirements.length)} شرط عضویت
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <User size={12} className="text-cyan1" />
            {ad.contact_name || 'مسئول جذب'}
          </span>
          <span className="inline-flex items-center gap-1">
            <CalendarDays size={12} className="text-cyan1" />
            {formatDate(ad.published_at)}
          </span>
        </div>

        {/* Capacity */}
        <div className="mt-3">
          <div className="mb-1.5 flex items-center justify-between text-[10px] text-muted">
            <span>ظرفیت عضویت</span>
            <span className="font-semibold text-white">
              {faNum(filled)} / {faNum(capacity)}
            </span>
          </div>
          <div
            className="h-1.5 w-full overflow-hidden rounded-full bg-white/8"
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
          <p className="mt-1.5 text-[10px] text-muted/80">
            {remaining > 0 ? `${faNum(remaining)} ظرفیت باقی‌مانده` : 'ظرفیت تکمیل است'}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-4 flex gap-2 border-t border-white/8 pt-4">
          <Link href={`/recruitment/${ad.id}`} className="btn btn-ghost btn-sm flex-1">
            مشاهده جزئیات
          </Link>
          <button type="button" onClick={() => onApply?.(ad)} className="btn btn-primary btn-sm flex-1">
            درخواست عضویت
          </button>
        </div>
      </div>
    </article>
  );
}