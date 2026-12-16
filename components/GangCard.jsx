'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Crown, Users, ArrowLeft } from 'lucide-react';
import { StatusPill } from '@/components/ui';
import { faNum } from '@/lib/utils';

export default function GangCard({ gang }) {
  const [imgOk, setImgOk] = useState(Boolean(gang.image_url));
  const color = gang.color || '#18D8F2';

  return (
    <article
      className="neon-live glass group relative h-full overflow-hidden transition-all duration-300 hover:-translate-y-1"
      style={{ ['--gc']: color }}
    >
      {/* رنگ اختصاصی گنگ هنگام هاور */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ boxShadow: `inset 0 0 0 1px ${color}55, 0 18px 44px -18px ${color}66` }}
      />

      {/* کاور */}
      <div className="relative h-32 overflow-hidden md:h-36">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: `linear-gradient(150deg, ${color}59, #070B16 78%)` }}
        />
        {imgOk && (
          <img
            src={gang.image_url}
            alt=""
            onError={() => setImgOk(false)}
            className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent"
        />
        <div className="absolute right-3 top-3">
          <StatusPill status={gang.status} />
        </div>
        {/* خط رنگی گنگ */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px]" style={{ background: color }} />
      </div>

      {/* بدنه کارت */}
      <div className="relative flex flex-1 flex-col p-4">
        <h3 className="text-base font-extrabold text-white md:text-lg">{gang.name}</h3>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Crown size={14} style={{ color }} />
            {gang.leader || '—'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users size={14} className="text-muted" />
            {faNum(gang.members_count)} عضو
          </span>
        </div>

        <p className="mt-3 line-clamp-3 text-[12px] leading-6 text-muted">{gang.description}</p>

        <div className="mt-4 flex items-center justify-between gap-3 pt-3">
          <span className="text-[10px] text-muted/80">Omega RolePlay</span>
          <Link
            href={`/gangs/${gang.slug}`}
            className="btn btn-ghost btn-sm group/btn hover:!text-white"
            style={{ borderColor: `${color}45` }}
          >
            مشاهده گنگ
            <ArrowLeft size={14} className="transition-transform group-hover/btn:-translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}