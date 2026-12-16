'use client';

import { useCallback, useEffect, useState } from 'react';
import { X, ChevronRight, ChevronLeft, Play } from 'lucide-react';

const CATS = [
  { key: 'all', label: 'همه' },
  { key: 'environment', label: 'محیط بازی' },
  { key: 'events', label: 'ایونت‌ها' },
  { key: 'players', label: 'بازیکنان' },
  { key: 'videos', label: 'ویدئوها' },
];

export default function GalleryGrid({ items }) {
  const [cat, setCat] = useState('all');
  const [index, setIndex] = useState(-1);

  const filtered = cat === 'all' ? items : items.filter((i) => i.category === cat);
  const active = index >= 0 ? filtered[index] : null;

  const close = useCallback(() => setIndex(-1), []);
  const next = useCallback(
    () => setIndex((i) => (i + 1) % Math.max(1, filtered.length)),
    [filtered.length]
  );
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + filtered.length) % Math.max(1, filtered.length)),
    [filtered.length]
  );

  useEffect(() => {
    if (index < 0) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') next();
      if (e.key === 'ArrowRight') prev();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [index, close, next, prev]);

  return (
    <>
      <div className="no-scrollbar mb-5 flex gap-2 overflow-x-auto">
        {CATS.map((c) => (
          <button
            key={c.key}
            onClick={() => {
              setCat(c.key);
              setIndex(-1);
            }}
            className={`whitespace-nowrap rounded-xl border px-4 py-2 text-[12px] font-semibold transition-all ${
              cat === c.key
                ? 'border-cyan1/40 bg-cyan1/10 text-cyan1'
                : 'border-white/8 bg-white/[0.03] text-muted hover:text-white'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="glass p-12 text-center text-sm text-muted">
          تصویری در این دسته ثبت نشده است.
        </div>
      ) : (
        <div className="columns-2 gap-3 md:columns-3 lg:columns-4">
          {filtered.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setIndex(i)}
              className="group mb-3 block w-full break-inside-avoid overflow-hidden rounded-xl border border-white/8 text-right"
            >
              <span className="relative block">
                <img
                  src={item.thumb_url || item.url}
                  alt={item.title}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                {item.media_type === 'video' && (
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur">
                      <Play size={16} />
                    </span>
                  </span>
                )}
                <span className="absolute bottom-2 right-2 text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                  {item.title}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}

      {active && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            onClick={close}
            aria-label="بستن"
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/5 text-white"
          >
            <X size={18} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="قبلی"
            className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-xl border border-white/15 bg-white/5 text-white md:right-6"
          >
            <ChevronRight size={20} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="بعدی"
            className="absolute left-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-xl border border-white/15 bg-white/5 text-white md:left-6"
          >
            <ChevronLeft size={20} />
          </button>

          <figure className="max-h-[85vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            {active.media_type === 'video' ? (
              <video src={active.url} controls className="max-h-[78vh] w-full rounded-xl" />
            ) : (
              <img
                src={active.url}
                alt={active.title}
                className="max-h-[78vh] w-full rounded-xl object-contain"
              />
            )}
            <figcaption className="mt-3 text-center text-xs text-muted">{active.title}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
