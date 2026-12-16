import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { statusMeta } from '@/lib/utils';

export function SectionHeading({ kicker, title, desc, action, center = false }) {
  return (
    <Reveal>
      <div
        className={`mb-6 flex flex-col gap-3 md:mb-8 ${
          center ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
        }`}
      >
        <div className={center ? 'max-w-2xl' : ''}>
          {kicker && <span className="kicker">{kicker}</span>}
          <h2 className="mt-3 text-xl font-extrabold text-white md:text-3xl">{title}</h2>
          {desc && <p className="mt-2 max-w-xl text-[13px] leading-7 text-muted md:text-sm">{desc}</p>}
        </div>
        {action}
      </div>
    </Reveal>
  );
}

export function PageHeader({ kicker, title, desc, children }) {
  return (
    <section className="relative overflow-hidden border-b border-white/5 pb-10 pt-10 md:pb-14 md:pt-14">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan1/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-purple1/10 blur-3xl" />
      <div className="wrap relative">
        {kicker && <span className="kicker">{kicker}</span>}
        <h1 className="mt-3 text-2xl font-extrabold leading-snug text-white md:text-4xl">{title}</h1>
        {desc && <p className="mt-3 max-w-2xl text-[13px] leading-7 text-muted md:text-sm">{desc}</p>}
        {children}
      </div>
    </section>
  );
}

export function StatusPill({ status, className = '' }) {
  const meta = statusMeta(status);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${className}`}
      style={{
        color: meta.color,
        borderColor: `${meta.color}40`,
        background: `${meta.color}14`,
      }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: meta.color }} />
      {meta.label}
    </span>
  );
}

export function EmptyState({ icon: Icon, title, desc, action }) {
  return (
    <div className="glass grid place-items-center px-6 py-14 text-center">
      {Icon && (
        <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] text-cyan1">
          <Icon size={24} />
        </div>
      )}
      <p className="text-sm font-bold text-white">{title}</p>
      {desc && <p className="mt-2 max-w-sm text-xs leading-6 text-muted">{desc}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Avatar({ name, src, size = 44, color = '#18D8F2' }) {
  if (src) {
    return (
      <img
        src={src}
        alt={name || 'آواتار'}
        width={size}
        height={size}
        className="rounded-xl object-cover"
        style={{ width: size, height: size, border: `1px solid ${color}40` }}
      />
    );
  }
  return (
    <span
      className="grid place-items-center rounded-xl text-xs font-bold"
      style={{
        width: size,
        height: size,
        color,
        background: `${color}18`,
        border: `1px solid ${color}35`,
      }}
    >
      {(name || '?').slice(0, 1)}
    </span>
  );
}

export function StatCard({ label, value, hint, color = '#18D8F2', icon: Icon }) {
  return (
    <div className="neon-live glass p-4">
      <div className="flex items-center justify-between">
        <p className="text-[11px] text-muted">{label}</p>
        {Icon && <Icon size={15} style={{ color }} />}
      </div>
      <p className="mt-2 text-xl font-extrabold text-white">{value}</p>
      {hint && <p className="mt-1 text-[10px] text-muted/70">{hint}</p>}
    </div>
  );
}

export function BackLink({ href = '/', label = 'بازگشت' }) {
  return (
    <Link href={href} className="text-xs text-muted transition-colors hover:text-cyan1">
      ← {label}
    </Link>
  );
}
