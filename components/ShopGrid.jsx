'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Check, Loader2, AlertCircle } from 'lucide-react';
import { faNum } from '@/lib/utils';

const CATS = [
  { key: 'all', label: 'همه' },
  { key: 'vehicle', label: 'خودرو' },
  { key: 'pet', label: 'پت' },
  { key: 'item', label: 'آیتم' },
  { key: 'package', label: 'بسته' },
];

const LABEL = { vehicle: 'خودرو', pet: 'پت', item: 'آیتم', package: 'بسته' };

export default function ShopGrid({ items, user }) {
  const [cat, setCat] = useState('all');
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState('');
  const [done, setDone] = useState(null);

  const filtered = cat === 'all' ? items : items.filter((i) => i.category === cat);

  const order = async (item) => {
    setError('');
    setBusy(item.id);
    try {
      const res = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: `سفارش فروشگاه: ${item.name}`,
          category: 'shop',
          priority: 'normal',
          message: `درخواست خرید «${item.name}» با قیمت ${item.price.toLocaleString('fa-IR')} تومان (ارز درون‌بازی). لطفاً برای هماهنگی پرداخت و تحویل راهنمایی کنید.`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'ثبت سفارش انجام نشد.');
      setDone({ name: item.name, ticketId: data.ticket?.id });
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(null);
    }
  };

  return (
    <>
      <div className="no-scrollbar mb-5 flex gap-2 overflow-x-auto">
        {CATS.map((c) => (
          <button
            key={c.key}
            onClick={() => setCat(c.key)}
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

      {error && (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-red1/30 bg-red1/10 px-4 py-3 text-[12px] text-red1">
          <AlertCircle size={15} /> {error}
        </div>
      )}

      {done && (
        <div className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-cyan1/30 bg-cyan1/10 px-4 py-3 text-[12px] text-cyan1">
          <Check size={15} /> سفارش «{done.name}» ثبت شد.
          <Link href="/dashboard/tickets" className="underline">
            پیگیری در تیکت‌ها
          </Link>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="glass p-12 text-center text-sm text-muted">
          آیتمی در این دسته موجود نیست.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article key={item.id} className="glass overflow-hidden">
              <div className="relative h-40">
                <img
                  src={item.image_url || '/images/city-street.jpg'}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] to-transparent" />
                <span className="absolute right-3 top-3 rounded-lg border border-white/15 bg-black/50 px-2 py-1 text-[10px] text-white backdrop-blur">
                  {LABEL[item.category] || item.category}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-bold text-white">{item.name}</h3>
                <p className="mt-2 line-clamp-2 min-h-[3rem] text-[11px] leading-6 text-muted">
                  {item.description}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm font-extrabold text-cyan1">
                    {faNum(item.price)} <span className="text-[10px] font-medium text-muted">تومان</span>
                  </span>
                </div>
                {user ? (
                  <button
                    onClick={() => order(item)}
                    disabled={busy === item.id}
                    className="btn btn-primary btn-sm mt-3 w-full"
                  >
                    {busy === item.id ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <ShoppingBag size={14} />
                    )}
                    ثبت سفارش
                  </button>
                ) : (
                  <Link href="/login?next=/shop" className="btn btn-ghost btn-sm mt-3 w-full">
                    برای خرید وارد شوید
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
