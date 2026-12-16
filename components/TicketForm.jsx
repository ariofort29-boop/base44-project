'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Loader2, Send, AlertCircle, CheckCircle2 } from 'lucide-react';

const CATEGORIES = [
  { value: 'general', label: 'عمومی' },
  { value: 'account', label: 'حساب کاربری' },
  { value: 'report', label: 'گزارش بازیکن' },
  { value: 'bug', label: 'باگ و مشکل فنی' },
  { value: 'shop', label: 'سفارش فروشگاه' },
];

export default function TicketForm({ user }) {
  const router = useRouter();
  const [form, setForm] = useState({
    subject: '',
    category: 'general',
    priority: 'normal',
    message: '',
    attachment_url: '',
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [created, setCreated] = useState(null);

  if (!user) {
    return (
      <div className="glass p-8 text-center">
        <p className="text-sm font-bold text-white">برای ارسال تیکت وارد حساب خود شوید</p>
        <p className="mt-2 text-xs leading-6 text-muted">
          تیکت‌ها به حساب کاربری شما متصل می‌شوند تا بتوانید پاسخ‌ها را پیگیری کنید.
        </p>
        <div className="mt-5 flex justify-center gap-2">
          <Link href="/login?next=/support" className="btn btn-primary btn-sm">
            ورود
          </Link>
          <Link href="/register" className="btn btn-ghost btn-sm">
            ثبت‌نام
          </Link>
        </div>
      </div>
    );
  }

  if (created) {
    return (
      <div className="glass p-8 text-center">
        <CheckCircle2 size={34} className="mx-auto text-cyan1" />
        <p className="mt-3 text-sm font-bold text-white">تیکت شما ثبت شد</p>
        <p className="mt-2 text-xs leading-6 text-muted">
          شماره تیکت: <span className="font-bold text-cyan1">#{created.id}</span> — پاسخ تیم
          پشتیبانی در همین صفحه قابل پیگیری است.
        </p>
        <div className="mt-5 flex justify-center gap-2">
          <Link href={`/dashboard/tickets/${created.id}`} className="btn btn-primary btn-sm">
            مشاهده تیکت
          </Link>
          <button onClick={() => setCreated(null)} className="btn btn-ghost btn-sm">
            تیکت جدید
          </button>
        </div>
      </div>
    );
  }

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'ارسال تیکت انجام نشد.');
      setCreated(data.ticket);
      setForm({ subject: '', category: 'general', priority: 'normal', message: '', attachment_url: '' });
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="glass p-5 md:p-6">
      <h2 className="text-sm font-bold text-white">ایجاد تیکت جدید</h2>
      <p className="mt-1 text-[11px] text-muted">موضوع و توضیحات را کامل بنویسید تا سریع‌تر بررسی شود.</p>

      {error && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-red1/30 bg-red1/10 px-3 py-2.5 text-[11px] text-red1">
          <AlertCircle size={14} /> {error}
        </div>
      )}

      <div className="mt-4 grid gap-3">
        <div>
          <label className="label" htmlFor="t-subject">موضوع</label>
          <input
            id="t-subject"
            className="field"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            placeholder="مثلاً مشکل در ورود به شهر"
            required
            minLength={4}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="t-cat">دسته‌بندی</label>
            <select
              id="t-cat"
              className="field"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value} className="bg-[#0c1322]">
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="t-prio">اولویت</label>
            <select
              id="t-prio"
              className="field"
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
            >
              <option value="low" className="bg-[#0c1322]">کم</option>
              <option value="normal" className="bg-[#0c1322]">عادی</option>
              <option value="high" className="bg-[#0c1322]">فوری</option>
            </select>
          </div>
        </div>

        <div>
          <label className="label" htmlFor="t-msg">توضیحات</label>
          <textarea
            id="t-msg"
            className="field min-h-[130px] resize-y"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="مشکل یا درخواست خود را با جزئیات بنویسید…"
            required
            minLength={10}
          />
        </div>

        <div>
          <label className="label" htmlFor="t-att">لینک پیوست (اختیاری)</label>
          <input
            id="t-att"
            className="field"
            value={form.attachment_url}
            onChange={(e) => setForm({ ...form, attachment_url: e.target.value })}
            placeholder="https://…"
            dir="ltr"
          />
        </div>
      </div>

      <button disabled={busy} className="btn btn-primary mt-4 w-full">
        {busy ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
        ارسال تیکت
      </button>
    </form>
  );
}
