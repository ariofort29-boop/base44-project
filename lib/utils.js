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
  pending: { label: 'در انتظار بررسی', color: '#F5C34D' },
  reviewing: { label: 'در حال بررسی', color: '#588CE2' },
  approved: { label: 'تأیید شده', color: '#75A7FF' },
  rejected: { label: 'رد شده', color: '#FF5C7A' },
  open: { label: 'باز', color: '#75A7FF' },
  closed: { label: 'بسته', color: '#929DB8' },
  active: { label: 'فعال', color: '#75A7FF' },
  inactive: { label: 'غیرفعال', color: '#929DB8' },
  recruiting: { label: 'در حال جذب', color: '#8E5BD9' },
  scheduled: { label: 'برنامه‌ریزی‌شده', color: '#F5C34D' },
  live: { label: 'در حال اجرا', color: '#FF5C7A' },
  finished: { label: 'پایان‌یافته', color: '#75A7FF' },
  cancelled: { label: 'لغو شده', color: '#929DB8' },
  completed: { label: 'تکمیل شده', color: '#75A7FF' },
  for_sale: { label: 'برای فروش', color: '#F5C34D' },
  seized: { label: 'توقیف‌شده', color: '#FF5C7A' },
  owned: { label: 'مالکیت‌شده', color: '#75A7FF' },
};

export function statusMeta(status) {
  return STATUS_LABELS[status] || { label: status || '—', color: '#929DB8' };
}

export function cn(...parts) {
  return parts.filter(Boolean).join(' ');
}
