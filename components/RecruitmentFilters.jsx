'use client';

import { useEffect, useMemo, useState, useTransition } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const TYPES = [
  { key: '', label: 'همه' },
  { key: 'gang', label: 'گنگ' },
  { key: 'job', label: 'جاب' },
];

export default function RecruitmentFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const activeType = searchParams.get('type') || '';
  const activeQuery = searchParams.get('q') || '';
  const [term, setTerm] = useState(activeQuery);

  // keep the input in sync when the URL changes (e.g. reset link)
  useEffect(() => {
    setTerm(searchParams.get('q') || '');
  }, [searchParams]);

  const buildUrl = useMemo(
    () =>
      (next) => {
        const params = new URLSearchParams();
        if (next.type) params.set('type', next.type);
        if (next.q) params.set('q', next.q);
        const qs = params.toString();
        return qs ? `/recruitment?${qs}` : '/recruitment';
      },
    []
  );

  const push = (next) => {
    startTransition(() => {
      router.replace(buildUrl(next), { scroll: false });
    });
  };

  // debounce search input -> URL
  useEffect(() => {
    if (term === activeQuery) return undefined;
    const t = setTimeout(() => push({ type: activeType, q: term.trim() }), 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [term]);

  const setType = (type) => push({ type, q: term.trim() });

  return (
    <div className="glass relative sticky top-16 z-30 mb-6 flex flex-col gap-3 rounded-2xl p-3 md:flex-row md:items-center md:gap-4">
      <div className="relative flex-1">
        <Search
          size={16}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
          aria-hidden
        />
        <label className="sr-only" htmlFor="recruit-search">
          جستجوی آگهی
        </label>
        <input
          id="recruit-search"
          type="search"
          className="field pr-9"
          placeholder="جستجوی آگهی، گنگ یا ارگان…"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
      </div>

      <div
        className="no-scrollbar flex gap-1.5 overflow-x-auto rounded-xl border border-white/8 bg-white/[0.03] p-1.5"
        role="group"
        aria-label="نوع آگهی"
      >
        {TYPES.map((t) => {
          const isActive = activeType === t.key;
          return (
            <button
              key={t.key || 'all'}
              type="button"
              onClick={() => setType(t.key)}
              aria-pressed={isActive}
              className={cn(
                'flex-1 whitespace-nowrap rounded-lg px-4 py-2 text-[12px] font-semibold transition-all md:flex-none',
                isActive
                  ? 'bg-gradient-to-b from-cyan1/20 to-cyan1/5 text-cyan1 shadow-[inset_0_0_0_1px_rgba(117,167,255,0.35)]'
                  : 'text-muted hover:bg-white/5 hover:text-white'
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {isPending && (
        <span className="absolute -bottom-5 left-3 flex items-center gap-1.5 text-[10px] text-muted">
          <Loader2 size={11} className="animate-spin" />
          در حال به‌روزرسانی…
        </span>
      )}
    </div>
  );
}