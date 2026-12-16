'use client';

import { Scale, Shield, HeartPulse, Wrench, Car } from 'lucide-react';
import { cn } from '@/lib/utils';

const ICONS = {
  scale: Scale,
  shield: Shield,
  heart: HeartPulse,
  wrench: Wrench,
  car: Car,
};

function rgba(hex, alpha) {
  const h = (hex || '#75A7FF').replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

export default function DepartmentCard({ department, onApply }) {
  const color = department.color || '#75A7FF';
  const Icon = ICONS[department.icon] || Shield;

  return (
    <article
      className="neon-live glass group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1.5"
      style={{
        boxShadow: `0 18px 40px -20px rgba(0,0,0,0.9)`,
      }}
    >
      {/* colored hover glow */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-16 h-32 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(50% 100% at 50% 100%, ${rgba(color, 0.28)}, transparent 70%)` }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ boxShadow: `inset 0 0 0 1px ${rgba(color, 0.35)}, 0 22px 48px -22px ${rgba(color, 0.55)}` }}
      />

      <div className="relative flex items-start justify-between gap-3">
        <span
          className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
          style={{
            color,
            background: rgba(color, 0.12),
            border: `1px solid ${rgba(color, 0.35)}`,
            boxShadow: `0 0 22px -6px ${rgba(color, 0.5)}, inset 0 0 18px -8px ${rgba(color, 0.6)}`,
          }}
        >
          <Icon size={22} />
        </span>
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold',
            department.is_open
              ? 'text-cyan1'
              : 'border-white/10 bg-white/[0.04] text-muted'
          )}
          style={
            department.is_open
              ? {
                  color: '#75A7FF',
                  borderColor: 'rgba(117,167,255,0.25)',
                  background: 'rgba(117,167,255,0.1)',
                }
              : undefined
          }
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: department.is_open ? '#75A7FF' : '#929DB8' }}
          />
          {department.is_open ? 'در حال جذب' : 'بسته'}
        </span>
      </div>

      <div className="relative mt-4">
        <h3 className="text-lg font-extrabold text-white">{department.name_fa}</h3>
        <p
          className="mt-0.5 text-[10px] font-semibold uppercase tracking-widest"
          style={{ color: rgba(color, 0.85) }}
        >
          {department.name_en}
        </p>
        <p className="mt-3 min-h-10 text-xs leading-6 text-muted">{department.description}</p>
      </div>

      <div className="relative mt-4">
        <button
          type="button"
          onClick={() => onApply?.(department)}
          className="btn btn-ghost btn-sm w-full group-hover:border-transparent"
          style={{ borderColor: rgba(color, 0.25) }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = rgba(color, 0.65);
            e.currentTarget.style.color = '#ffffff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = rgba(color, 0.25);
            e.currentTarget.style.color = '';
          }}
        >
          باز کردن تیکت
        </button>
      </div>
    </article>
  );
}