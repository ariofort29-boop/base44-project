'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { StatusPill, EmptyState } from '@/components/ui';
import { faNum, formatDate, formatDateTime } from '@/lib/utils';
import { Plus, Search, Pencil, Trash2, X, Inbox, AlertCircle, RefreshCw } from 'lucide-react';

/* ---------- نمایش مقدار یک ستون بر اساس type ---------- */
function CellValue({ row, col }) {
  const value = row?.[col.key];

  switch (col.type) {
    case 'date':
      return <span>{formatDate(value)}</span>;
    case 'datetime':
      return <span>{formatDateTime(value)}</span>;
    case 'num':
      return <span className="tabular-nums">{faNum(value)}</span>;
    case 'status':
      return <StatusPill status={value} />;
    case 'bool':
      return value ? (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan1/30 bg-cyan1/10 px-2.5 py-1 text-[10px] font-semibold text-cyan1">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan1" />
          فعال
        </span>
      ) : (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-semibold text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-muted" />
          غیرفعال
        </span>
      );
    case 'color': {
      if (!value) return <span className="text-muted">—</span>;
      return (
        <span className="inline-flex items-center gap-2">
          <span
            className="inline-block h-4 w-4 rounded-md border border-white/20"
            style={{ background: value }}
            aria-hidden="true"
          />
          <span dir="ltr" className="font-mono text-[11px] text-white/80">
            {String(value)}
          </span>
        </span>
      );
    }
    case 'image':
      return value ? (
        <img
          src={value}
          alt=""
          loading="lazy"
          className="h-10 w-10 rounded-lg border border-white/10 object-cover"
        />
      ) : (
        <span className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-[10px] text-muted">
          —
        </span>
      );
    case 'lookup': {
      const opt = (col.options || []).find((o) => String(o.value) === String(value));
      return <span>{opt ? opt.label : faNum(value)}</span>;
    }
    default: {
      const text = value === null || value === undefined ? '' : String(value);
      return text ? (
        <span title={text} className="max-w-[220px] truncate">
          {text}
        </span>
      ) : (
        <span className="text-muted">—</span>
      );
    }
  }
}

/* ---------- ورودی فرم بر اساس type فیلد ---------- */
function FieldInput({ field, value, onChange, disabled }) {
  if (field.type === 'checkbox') {
    return (
      <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3">
        <input
          type="checkbox"
          checked={!!value}
          onChange={(e) => onChange(field.key, e.target.checked)}
          disabled={disabled}
          className="h-4 w-4 accent-[#75A7FF]"
        />
        <span className="text-xs text-white/85">{field.hint || 'فعال باشد'}</span>
      </label>
    );
  }

  const common = {
    id: `f-${field.key}`,
    value: value ?? '',
    disabled,
    onChange: (e) => onChange(field.key, e.target.value),
    placeholder: field.placeholder || '',
  };

  if (field.type === 'textarea') {
    return <textarea {...common} rows={3} className="field resize-y" />;
  }
  if (field.type === 'select') {
    return (
      <select {...common} className="field">
        <option value="">{field.placeholder || '— انتخاب کنید —'}</option>
        {(field.options || []).map((opt) => {
          const v = typeof opt === 'object' ? opt.value : opt;
          const label = typeof opt === 'object' ? opt.label : opt;
          return (
            <option key={String(v)} value={String(v)}>
              {label}
            </option>
          );
        })}
      </select>
    );
  }
  const type =
    field.type === 'number'
      ? 'number'
      : field.type === 'url'
        ? 'url'
        : field.type === 'datetime'
          ? 'datetime-local'
          : 'text';
  return <input {...common} type={type} className="field" />;
}

/* ---------- کامپوننت اصلی ---------- */
export default function ResourceManager({
  resource,
  title,
  description,
  columns,
  fields,
  initialRows,
  extraActions,
  idKey = 'id',
}) {
  const router = useRouter();
  const [rows, setRows] = useState(Array.isArray(initialRows) ? initialRows : []);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null); // { mode: 'create' } | { mode: 'edit', row }
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [deleting, setDeleting] = useState(null); // row
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) =>
      columns.some((col) => {
        const v = row[col.key];
        return v !== null && v !== undefined && String(v).toLowerCase().includes(q);
      })
    );
  }, [rows, search, columns]);

  const rowId = (row) => (row && row[idKey] !== undefined && row[idKey] !== null ? row[idKey] : null);

  async function fetchRows() {
    setRefreshing(true);
    try {
      const res = await fetch(`/api/admin/${resource}`, { cache: 'no-store' });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok && Array.isArray(data.rows)) setRows(data.rows);
    } finally {
      setRefreshing(false);
    }
  }

  async function afterMutation() {
    await fetchRows();
    router.refresh();
  }

  function openCreate() {
    const init = {};
    for (const f of fields) init[f.key] = f.type === 'checkbox' ? false : '';
    setForm(init);
    setFormError('');
    setEditing({ mode: 'create' });
  }

  function openEdit(row) {
    const init = {};
    for (const f of fields) {
      const v = row[f.key];
      if (f.type === 'checkbox') init[f.key] = !!v;
      else if (f.type === 'datetime' && v) init[f.key] = new Date(v).toISOString().slice(0, 16);
      else init[f.key] = v === null || v === undefined ? '' : String(v);
    }
    setForm(init);
    setFormError('');
    setEditing({ mode: 'edit', row });
  }

  function closeModal() {
    if (saving) return;
    setEditing(null);
    setFormError('');
  }

  async function submitForm(e) {
    e.preventDefault();
    if (saving) return;
    setFormError('');
    setSaving(true);
    try {
      const payload = {};
      for (const f of fields) payload[f.key] = form[f.key];
      const isEdit = editing?.mode === 'edit';
      const url = isEdit ? `/api/admin/${resource}/${rowId(editing.row)}` : `/api/admin/${resource}`;
      const res = await fetch(url, {
        method: isEdit ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || 'ذخیره با خطا مواجه شد.');
      }
      setEditing(null);
      await afterMutation();
    } catch (err) {
      setFormError(err.message || 'ذخیره با خطا مواجه شد.');
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleting || deleteBusy) return;
    setDeleteError('');
    setDeleteBusy(true);
    try {
      const res = await fetch(`/api/admin/${resource}/${rowId(deleting)}`, { method: 'DELETE' });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'حذف با خطا مواجه شد.');
      setDeleting(null);
      await afterMutation();
    } catch (err) {
      setDeleteError(err.message || 'حذف با خطا مواجه شد.');
    } finally {
      setDeleteBusy(false);
    }
  }

  const showActions = (row) => rowId(row) !== null;

  return (
    <section className="glass overflow-hidden p-0">
      {/* هدر */}
      <div className="flex flex-col gap-4 border-b border-white/[0.06] p-4 md:flex-row md:items-center md:justify-between md:p-5">
        <div className="min-w-0">
          <h2 className="text-base font-extrabold text-white md:text-lg">{title}</h2>
          {description && <p className="mt-1.5 text-xs leading-6 text-muted">{description}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {extraActions}
          <button
            onClick={openCreate}
            className="btn btn-primary btn-sm"
            disabled={fields.length === 0}
          >
            <Plus size={15} />
            افزودن
          </button>
        </div>
      </div>

      {/* جست‌وجو */}
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3 md:px-5">
        <div className="relative w-full max-w-xs">
          <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جست‌وجو در جدول…"
            className="field py-2 ps-9 text-xs"
          />
        </div>
        <span className="ms-auto hidden text-[11px] text-muted sm:block">
          {faNum(filtered.length)} مورد
        </span>
        <button
          onClick={fetchRows}
          className="btn btn-ghost btn-sm"
          disabled={refreshing}
          aria-label="به‌روزرسانی جدول"
          title="به‌روزرسانی"
        >
          <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
        </button>
      </div>

      {/* جدول */}
      {filtered.length === 0 ? (
        <div className="p-4 md:p-6">
          <EmptyState
            icon={Inbox}
            title="موردی برای نمایش نیست"
            desc={
              search
                ? 'نتیجه‌ای برای عبارت جست‌وجو پیدا نشد.'
                : 'هنوز رکوردی ثبت نشده است؛ با دکمه «افزودن» اولین مورد را بسازید.'
            }
            action={
              !search ? (
                <button onClick={openCreate} className="btn btn-primary btn-sm">
                  <Plus size={14} />
                  افزودن
                </button>
              ) : null
            }
          />
        </div>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={col.key}>{col.label}</th>
                ))}
                <th className="text-left">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, i) => (
                <tr key={rowId(row) ?? i} className="transition-colors hover:bg-white/[0.02]">
                  {columns.map((col) => (
                    <td key={col.key} className="text-white/85">
                      <CellValue row={row} col={col} />
                    </td>
                  ))}
                  <td className="text-left">
                    {showActions(row) ? (
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEdit(row)}
                          className="btn btn-ghost btn-sm !px-2.5 !py-1.5"
                          aria-label="ویرایش"
                          title="ویرایش"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => {
                            setDeleteError('');
                            setDeleting(row);
                          }}
                          className="btn btn-danger btn-sm !px-2.5 !py-1.5"
                          aria-label="حذف"
                          title="حذف"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ) : (
                      <span className="text-[11px] text-muted">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* مودال ایجاد / ویرایش */}
      {editing && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center overflow-y-auto p-0 sm:items-center sm:p-6">
          <div className="fixed inset-0 bg-[#050a14]/75 backdrop-blur-sm" onClick={closeModal} />
          <form
            onSubmit={submitForm}
            className="glass relative z-10 w-full max-w-2xl rounded-b-none p-5 sm:rounded-2xl md:p-6"
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-white md:text-base">
                  {editing.mode === 'edit' ? 'ویرایش رکورد' : 'افزودن رکورد جدید'}
                </h3>
                <p className="mt-1 text-[11px] text-muted">{title}</p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white"
                aria-label="بستن"
              >
                <X size={16} />
              </button>
            </div>

            {formError && (
              <div className="mb-4 flex items-center gap-2 rounded-xl border border-red1/30 bg-red1/10 px-3.5 py-2.5 text-xs text-red1">
                <AlertCircle size={15} className="shrink-0" />
                {formError}
              </div>
            )}

            <div className="no-scrollbar grid max-h-[58dvh] gap-4 overflow-y-auto pe-1 sm:grid-cols-2">
              {fields.map((field) => (
                <div key={field.key} className={field.type === 'textarea' ? 'sm:col-span-2' : ''}>
                  {field.type !== 'checkbox' && (
                    <label htmlFor={`f-${field.key}`} className="label">
                      {field.label}
                    </label>
                  )}
                  <FieldInput field={field} value={form[field.key]} disabled={saving} onChange={(k, v) => setForm((f) => ({ ...f, [k]: v }))} />
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-end gap-2 border-t border-white/[0.06] pt-4">
              <button type="button" onClick={closeModal} className="btn btn-ghost btn-sm" disabled={saving}>
                انصراف
              </button>
              <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
                {saving ? 'در حال ذخیره…' : 'ذخیره'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* مودال تأیید حذف */}
      {deleting && (
        <div className="fixed inset-0 z-[80] grid place-items-center p-4">
          <div className="fixed inset-0 bg-[#050a14]/75 backdrop-blur-sm" onClick={() => !deleteBusy && setDeleting(null)} />
          <div className="glass relative z-10 w-full max-w-sm p-5">
            <div className="grid h-12 w-12 place-items-center rounded-2xl border border-red1/30 bg-red1/10 text-red1">
              <Trash2 size={20} />
            </div>
            <h3 className="mt-4 text-sm font-extrabold text-white">تأیید حذف</h3>
            <p className="mt-2 text-xs leading-6 text-muted">
              آیا از حذف این رکورد اطمینان دارید؟ این عمل قابل بازگشت نیست.
            </p>
            {deleteError && (
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-red1/30 bg-red1/10 px-3 py-2 text-[11px] text-red1">
                <AlertCircle size={13} />
                {deleteError}
              </div>
            )}
            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                onClick={() => setDeleting(null)}
                className="btn btn-ghost btn-sm"
                disabled={deleteBusy}
              >
                انصراف
              </button>
              <button onClick={confirmDelete} className="btn btn-danger btn-sm" disabled={deleteBusy}>
                {deleteBusy ? 'در حال حذف…' : 'حذف'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}