export const FA = new Intl.NumberFormat('fa-IR');

export function faNum(n) {
  if (n === null || n === undefined || Number.isNaN(Number(n))) return '—';
  return FA.format(Number(n));
}

export function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return new Intl.DateTimeFormat('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d);
}

export function formatDateTime(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return new Intl.DateTimeFormat('fa-IR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(d);
}

export function timeAgo(value) {
  if (!value) return '—';
  const diff = Date.now() - new Date(value).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'همین حالا';
  if (m < 60) return `${faNum(m)} دقیقه پیش`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${faNum(h)} ساعت پیش`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${faNum(d)} روز پیش`;
  return formatDate(value);
}

export const STATUS_LABELS = {
  pending: { label: 'در انتظار بررسی', color: '#F6D34D' },
  reviewing: { label: 'در حال بررسی', color: '#69A8FF' },
  approved: { label: 'تأیید شده', color: '#18D8F2' },
  rejected: { label: 'رد شده', color: '#FF6687' },
  open: { label: 'باز', color: '#18D8F2' },
  closed: { label: 'بسته', color: '#929BAB' },
  active: { label: 'فعال', color: '#18D8F2' },
  inactive: { label: 'غیرفعال', color: '#929BAB' },
  recruiting: { label: 'در حال جذب', color: '#A98AFF' },
  scheduled: { label: 'برنامه‌ریزی‌شده', color: '#F6D34D' },
  live: { label: 'در حال اجرا', color: '#FF6687' },
  finished: { label: 'پایان‌یافته', color: '#18D8F2' },
  cancelled: { label: 'لغو شده', color: '#929BAB' },
  completed: { label: 'تکمیل شده', color: '#18D8F2' },
  for_sale: { label: 'برای فروش', color: '#F6D34D' },
  seized: { label: 'توقیف‌شده', color: '#FF6687' },
  owned: { label: 'مالکیت‌شده', color: '#18D8F2' },
};

export function statusMeta(status) {
  return STATUS_LABELS[status] || { label: status || '—', color: '#929BAB' };
}

export function cn(...parts) {
  return parts.filter(Boolean).join(' ');
}
