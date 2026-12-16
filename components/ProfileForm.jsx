'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, CheckCircle2, Loader2, Save } from 'lucide-react';
import { Avatar } from '@/components/ui';

export default function ProfileForm({ user }) {
  const router = useRouter();
  const [form, setForm] = useState({
    display_name: user.display_name || '',
    avatar_url: user.avatar_url || '',
    player_uid: user.player_uid || '',
    discord: user.discord || '',
    bio: user.bio || '',
  });
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) => {
    setSaved(false);
    setForm((f) => ({ ...f, [key]: e.target.value }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    if (loading) return;
    setError('');
    setSaved(false);

    const displayName = form.display_name.trim();
    if (!displayName) {
      setError('نام نمایشی نمی‌تواند خالی باشد.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          display_name: displayName,
          avatar_url: form.avatar_url.trim(),
          player_uid: form.player_uid.trim(),
          discord: form.discord.trim(),
          bio: form.bio.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || 'ذخیره تغییرات ناموفق بود. دوباره تلاش کنید.');
        setLoading(false);
        return;
      }
      setSaved(true);
      router.refresh();
      setLoading(false);
    } catch {
      setError('ارتباط با سرور برقرار نشد. اتصال خود را بررسی کنید.');
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="glass grid gap-5 p-5 md:p-6" noValidate>
      {/* Avatar preview */}
      <div className="flex items-center gap-4">
        <Avatar
          name={form.display_name || user.username}
          src={form.avatar_url.trim() || undefined}
          size={64}
        />
        <div className="min-w-0">
          <p className="text-sm font-bold text-white">{form.display_name || user.username}</p>
          <p className="mt-1 text-[11px] leading-5 text-muted">
            پیش‌نمایش آواتار؛ با وارد کردن لینک تصویر، به‌صورت زنده تغییر می‌کند.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="pf-display-name">
            نام نمایشی <span className="text-red1">*</span>
          </label>
          <input
            id="pf-display-name"
            className="field"
            type="text"
            value={form.display_name}
            onChange={set('display_name')}
            placeholder="نام نمایشی شما"
            disabled={loading}
            required
          />
        </div>
        <div>
          <label className="label" htmlFor="pf-avatar">
            آواتار (URL)
          </label>
          <input
            id="pf-avatar"
            className="field"
            type="url"
            dir="ltr"
            value={form.avatar_url}
            onChange={set('avatar_url')}
            placeholder="https://example.com/avatar.jpg"
            disabled={loading}
          />
        </div>
        <div>
          <label className="label" htmlFor="pf-uid">
            شناسه کاربری در سرور
          </label>
          <input
            id="pf-uid"
            className="field"
            type="text"
            dir="ltr"
            value={form.player_uid}
            onChange={set('player_uid')}
            placeholder="مثلاً 125"
            disabled={loading}
          />
        </div>
        <div>
          <label className="label" htmlFor="pf-discord">
            دیسکورد
          </label>
          <input
            id="pf-discord"
            className="field"
            type="text"
            dir="ltr"
            value={form.discord}
            onChange={set('discord')}
            placeholder="username#0000"
            disabled={loading}
          />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="pf-bio">
          بیوگرافی
        </label>
        <textarea
          id="pf-bio"
          className="field min-h-[110px] resize-y leading-7"
          value={form.bio}
          onChange={set('bio')}
          placeholder="کمی درباره خودت و شخصیتی که در شهر اومگا بازی می‌کنی بنویس…"
          maxLength={500}
          disabled={loading}
        />
        <p className="mt-1.5 text-[11px] text-muted/70">{form.bio.length} / 500</p>
      </div>

      {error && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red1/35 bg-red1/10 px-3 py-2.5 text-xs leading-6 text-red1"
        >
          <AlertCircle size={15} className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}
      {saved && !error && (
        <p
          role="status"
          className="flex items-center gap-2 rounded-xl border border-cyan1/30 bg-cyan1/10 px-3 py-2.5 text-xs text-cyan1"
        >
          <CheckCircle2 size={15} />
          تغییرات با موفقیت ذخیره شد.
        </p>
      )}

      <div>
        <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={loading}>
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          {loading ? 'در حال ذخیره…' : 'ذخیره تغییرات'}
        </button>
      </div>
    </form>
  );
}