
import { memo } from 'react'
import { rupiah } from '../utils/format'

/* =========================================
   CHECK CHIP
========================================= */

function CheckChipBase({
  label,
  active,
  onClick,
  focusable = true,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      tabIndex={focusable ? 0 : -1}
      className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-[color,background-color,border-color,box-shadow] duration-200 ${
        active
          ? `
            border-navy bg-navy text-white shadow-sm
            [html[data-theme='dark']_&]:border-[#8297B1]
            [html[data-theme='dark']_&]:bg-[#7188A5]
          `
          : `
            border-[var(--border)]
            bg-[var(--surface)]
            text-[var(--text-secondary)]
            hover:border-navy/40
            hover:bg-[var(--surface-hover)]
            hover:text-[var(--text-primary)]

            [html[data-theme='dark']_&]:border-[#46566B]
            [html[data-theme='dark']_&]:bg-[#3A4A5F]
            [html[data-theme='dark']_&]:text-[#D2DCE8]
            [html[data-theme='dark']_&]:hover:border-[#8297B1]
            [html[data-theme='dark']_&]:hover:bg-[#43566E]
            [html[data-theme='dark']_&]:hover:text-white
          `
      }`}
    >
      <span
        aria-hidden="true"
        className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border transition-colors duration-150 ${
          active
            ? `
              border-white/60 bg-white/15 text-white
            `
            : `
              border-[var(--border)] text-transparent
              [html[data-theme='dark']_&]:border-[#7188A5]
            `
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

export const CheckChip = memo(
  CheckChipBase,
  (a, b) =>
    a.label === b.label &&
    a.active === b.active &&
    a.focusable === b.focusable
)

/* =========================================
   COUNT BADGE
========================================= */

export function CountBadge({ count }) {
  if (!count) return null

  return (
    <span
      className="
        flex h-5 min-w-5 shrink-0 items-center justify-center
        rounded-full bg-navy px-1.5
        text-[11px] font-medium text-white
        [html[data-theme='dark']_&]:bg-[#7188A5]
      "
    >
      {count}
    </span>
  )
}

/* =========================================
   CARD SHELL
========================================= */

export function CardShell({
  active,
  children,
  className = '',
}) {
  return (
    <section
      className={`relative overflow-hidden rounded-xl border bg-[var(--surface-raised)] shadow-sm transition-[background-color,border-color,box-shadow] duration-300 ${
        active
          ? `
            border-[var(--text-muted)] shadow-md
            [html[data-theme='dark']_&]:border-[#8297B1]
          `
          : 'border-[var(--border)]'
      } ${className}`}
    >
      <span
        className="
          absolute inset-x-0 top-0 h-0.5 bg-navy
          [html[data-theme='dark']_&]:bg-[#7188A5]
        "
      />

      {children}
    </section>
  )
}

/* =========================================
   FILTER CARD
========================================= */

export function FilterCard({
  title,
  subtitle,
  count = 0,
  active,
  children,
  onClear,
}) {
  const isActive = active ?? count > 0

  return (
    <CardShell active={isActive} className="p-4 pt-5">
      <header className="flex min-h-11 items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h3
            className="
              whitespace-nowrap font-serif text-base
              text-[var(--text-primary)]
              transition-colors duration-300
            "
          >
            {title}
          </h3>

          {subtitle && (
            <p
              className="
                mt-0.5 text-[11px] font-medium uppercase tracking-wider
                text-[var(--text-muted)]
              "
            >
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {onClear && (
            <button
              type="button"
              onClick={onClear}
              aria-label={`Hapus pilihan ${title}`}
              title="Hapus pilihan"
              className="
                flex h-7 w-7 items-center justify-center
                rounded-full text-[var(--text-muted)]
                transition-colors
                hover:bg-[var(--surface-hover)]
                hover:text-red-500
              "
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path d="M3 6h18" />
                <path d="M8 6V4h8v2" />
                <path d="m19 6-1 14H6L5 6" />
                <path d="M10 11v5M14 11v5" />
              </svg>
            </button>
          )}

          <span
            className="
              flex h-5 min-w-5 shrink-0 items-center justify-center
              rounded-full bg-navy px-1.5
              text-[11px] font-medium text-white
              [html[data-theme='dark']_&]:bg-[#7188A5]
            "
          >
            {count}
          </span>
        </div>
      </header>

      <div className="mt-3">{children}</div>
    </CardShell>
  )
}

/* =========================================
   BUDGET SLIDER
========================================= */

export function BudgetSlider({
  limit,
  maxPrice,
  onMaxPrice,
}) {
  return (
    <div>
      <p
        className="
          text-2xl font-semibold
          text-[var(--text-primary)]
          transition-colors duration-300
        "
      >
        {maxPrice >= limit.max
          ? 'Tanpa batas'
          : rupiah(maxPrice)}
      </p>

      <input
        type="range"
        aria-label="Anggaran maksimum"
        min={limit.step}
        max={limit.max}
        step={limit.step}
        value={maxPrice}
        onChange={(e) => onMaxPrice(Number(e.target.value))}
        className="
          mt-3 w-full accent-navy
          [html[data-theme='dark']_&]:accent-[#8297B1]
        "
      />

      <div
        className="
          mt-1 flex justify-between
          text-[11px] text-[var(--text-muted)]
        "
      >
        <span>{rupiah(limit.step)}</span>
        <span>{rupiah(limit.max)}</span>
      </div>
    </div>
  )
}
