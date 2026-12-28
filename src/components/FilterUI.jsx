import { memo } from 'react'
import { rupiah } from '../utils/format'

function CheckChipBase({ label, active, onClick, focusable = true }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      tabIndex={focusable ? 0 : -1}
      className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-[color,background-color,border-color,box-shadow] duration-150 ${
        active
          ? 'border-navy bg-navy text-white shadow-sm'
          : 'border-slate-200 bg-white text-slate-600 hover:border-navy/40 hover:text-navy'
      }`}
    >
      <span
        aria-hidden="true"
        className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border transition-colors duration-150 ${
          active ? 'border-white/60 bg-white/15 text-white' : 'border-slate-300 text-transparent'
        }`}
      >
        <svg
          className="h-2.5 w-2.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m5 12 5 5 9-10" />
        </svg>
      </span>
      {label}
    </button>
  )
}

// onClick sengaja diabaikan dalam perbandingan: handler toggle dari JelajahiGym
// bersifat stabil, jadi tap satu chip tidak merender ulang chip lain.
export const CheckChip = memo(
  CheckChipBase,
  (a, b) => a.label === b.label && a.active === b.active && a.focusable === b.focusable
)

export function CountBadge({ count }) {
  if (!count) return null
  return (
    <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-navy px-1.5 text-[11px] font-medium text-white">
      {count}
    </span>
  )
}

// cangkang kartu: tampil sama di semua panel; aktif hanya menebalkan tepi
export function CardShell({ active, children, className = '' }) {
  return (
    <section
      className={`relative overflow-hidden rounded-xl border bg-white shadow-sm transition-colors duration-200 ${
        active ? 'border-navy/40' : 'border-slate-200'
      } ${className}`}
    >
      <span className="absolute inset-x-0 top-0 h-0.5 bg-navy" />
      {children}
    </section>
  )
}

export function FilterCard({ title, subtitle, count = 0, active, children }) {
  const isActive = active ?? count > 0
  return (
    <CardShell active={isActive} className="p-4 pt-5">
      <header className="flex min-h-11 items-start justify-between gap-2">
        <div>
          <h3 className="font-serif text-base text-navy">{title}</h3>
          {subtitle && (
            <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-slate-400">
              {subtitle}
            </p>
          )}
        </div>
        <CountBadge count={count} />
      </header>
      <div className="mt-3">{children}</div>
    </CardShell>
  )
}

export function BudgetSlider({ limit, maxPrice, onMaxPrice }) {
  return (
    <div>
      <p className="text-2xl font-semibold text-navy">
        {maxPrice >= limit.max ? 'Tanpa batas' : rupiah(maxPrice)}
      </p>
      <input
        type="range"
        aria-label="Anggaran maksimum"
        min={limit.step}
        max={limit.max}
        step={limit.step}
        value={maxPrice}
        onChange={(e) => onMaxPrice(Number(e.target.value))}
        className="mt-3 w-full accent-navy"
      />
      <div className="mt-1 flex justify-between text-[11px] text-slate-400">
        <span>{rupiah(limit.step)}</span>
        <span>{rupiah(limit.max)}</span>
      </div>
    </div>
  )
}