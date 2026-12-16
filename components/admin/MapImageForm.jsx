'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Image as ImageIcon, Save, Loader2 } from 'lucide-react';

export default function MapImageForm({ initialUrl = '' }) {
  const router = useRouter();
  const [url, setUrl] = useState(initialUrl);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function save(e) {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    setError('');
    setMessage('');
    try {
      const res = await fetch('/api/admin/map-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ map_image_url: url.trim() }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'ذخیره تصویر نقشه با خطا مواجه شد.');
      setMessage('تصویر نقشه ذخیره شد.');
      router.refresh();
    } catch (err) {
      setError(err.message || 'ذخیره تصویر نقشه با خطا مواجه شد.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} className="glass space-y-3 p-4 md:p-5">
      <div>
        <h2 className="flex items-center gap-2 text-base font-extrabold text-white">
          <ImageIcon size={16} className="text-cyan1" /> تصویر نقشه شهر
        </h2>
        <p className="mt-1.5 text-xs leading-6 text-muted">
          آدرس تصویر ماهواره‌ای نقشه را وارد کنید. اگر خالی بماند، نقشه گرافیکی پیش‌فرض نمایش داده می‌شود.
        </p>
      </div>

      <label className="block">
        <span className="label">آدرس تصویر (URL)</span>
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="/images/map-city.jpg یا https://…"
          className="field"
          dir="ltr"
        />
      </label>

      {url ? (
        <img
          src={url}
          alt="پیش‌نمایش نقشه"
          className="h-40 w-full rounded-xl border border-white/10 object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      ) : null}

      {error && <p className="text-[11px] text-red1">{error}</p>}
      {message && <p className="text-[11px] text-cyan1">{message}</p>}

      <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
        {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
        ذخیره تصویر نقشه
      </button>
    </form>
  );
}
