
import { useEffect, useRef, useState } from 'react'

import { equipmentGroups, facilityList } from '../data/gyms'
import { rupiah } from '../utils/format'

import {
  BudgetSlider,
  CardShell,
  CheckChip,
  CountBadge,
  FilterCard,
} from './FilterUI'

import { EquipmentResults, SearchBox } from './EquipmentSearch'
import { useEquipmentSearch } from '../hooks/useEquipmentSearch'

/* =========================================
   CHEVRON
========================================= */

function Chevron({ open }) {
  return (
    <svg
      className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
        open ? 'rotate-180' : ''
      }`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

/* =========================================
   STAGGERED WAVE WRAPPER
========================================= */

function Pop({
  i = 0,
  step = 65,
  className = '',
  children,
}) {
  return (
    <div
      className={`anim-chip-in ${className}`}
      style={{
        '--equipment-chip-delay': `${Math.min(i, 12) * step}ms`,
        animationDelay: `${Math.min(i, 12) * step}ms`,
      }}
    >
      {children}
    </div>
  )
}

/* =========================================
   FILTER BAR CELL
========================================= */

function Cell({ label, value, active, open, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      className={`flex flex-col items-start gap-1 px-5 py-3.5 text-left transition-colors duration-200 first:rounded-l-2xl last:rounded-r-2xl hover:bg-[var(--surface-hover)] ${
        open
          ? 'bg-[var(--surface-hover)] shadow-[inset_0_-2px_0_0_var(--color-navy)]'
          : ''
      }`}
    >
      <span className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
        {label}
      </span>

      <span className="flex w-full items-center justify-between gap-3">
        <span
          className={`truncate text-sm ${
            active
              ? 'font-semibold text-[var(--text-primary)]'
              : 'text-[var(--text-secondary)]'
          }`}
        >
          {value}
        </span>

        <Chevron open={open} />
      </span>
    </button>
  )
}

/* =========================================
   PANEL HEADER
========================================= */

function PanelHeader({ title, hint }) {
  return (
    <div className="mb-4">
      <h2 className="font-serif text-xl text-[var(--text-primary)]">
        {title}
      </h2>

      {hint && (
        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
          {hint}
        </p>
      )}
    </div>
  )
}

/* =========================================
   PANEL FOOTER
========================================= */

function PanelFooter({
  note,
  clearLabel = 'Hapus pilihan',
  onClear,
  resultCount,
  onDone,
}) {
  return (
    <div className="mt-5 flex items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
      <div className="flex items-center gap-4 text-xs">
        {note && (
          <span className="font-medium text-[var(--text-primary)]">
            {note}
          </span>
        )}

        {onClear && (
          <button
            type="button"
            onClick={onClear}
            className="text-[var(--text-secondary)] underline-offset-2 transition hover:text-[var(--text-primary)] hover:underline"
          >
            {clearLabel}
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={onDone}
        className="
          rounded-lg
          bg-navy
          px-6 py-2.5
          text-sm font-medium text-white
          shadow-sm
          transition-all duration-300
          hover:-translate-y-0.5
          hover:bg-[#263B5C]
          hover:shadow-md

          [html[data-theme='dark']_&]:bg-[#7188A5]
          [html[data-theme='dark']_&]:hover:bg-[#8297B1]

          motion-reduce:translate-y-0
          motion-reduce:transition-none
        "
      >
        Lihat {resultCount} gym
      </button>
    </div>
  )
}

/* =========================================
   EQUIPMENT BROWSER
========================================= */

function EquipmentBrowser({ selected, onToggle, onRemove }) {
  const [activeTitle, setActiveTitle] = useState(() => {
    const withPick = equipmentGroups.find((group) =>
      group.items.some((item) => selected.includes(item)),
    )

    return (withPick ?? equipmentGroups[0]).title
  })

  const tabRefs = useRef([])

  const index = equipmentGroups.findIndex(
    (group) => group.title === activeTitle,
  )

  const group = equipmentGroups[index]

  const groupCount = group.items.filter((item) =>
    selected.includes(item),
  ).length

  const onKeyDown = (event) => {
    if (
      event.key !== 'ArrowDown' &&
      event.key !== 'ArrowUp'
    ) {
      return
    }

    event.preventDefault()

    const step = event.key === 'ArrowDown' ? 1 : -1

    const next =
      (index + step + equipmentGroups.length) %
      equipmentGroups.length

    setActiveTitle(equipmentGroups[next].title)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="grid grid-cols-[15rem_1fr] items-stretch gap-4">
      {/* Kategori alat */}
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label="Kategori alat"
        onKeyDown={onKeyDown}
        className="
          relative overflow-hidden
          rounded-xl
          border border-[var(--border)]
          bg-[var(--surface-raised)]
          transition-colors duration-300

          [html[data-theme='dark']_&]:border-[#46566B]
          [html[data-theme='dark']_&]:bg-[#34465D]
        "
      >
        {/* Active category indicator */}
        <span
          aria-hidden="true"
          style={{
            transform: `translateY(${index * 2.5}rem)`,
          }}
          className="
            pointer-events-none
            absolute inset-x-0 top-0
            h-10
            bg-[var(--surface-hover)]
            shadow-[inset_3px_0_0_0_var(--color-navy)]
            transition-transform
            duration-300
            ease-[cubic-bezier(0.16,1,0.3,1)]
            motion-reduce:transition-none

            [html[data-theme='dark']_&]:bg-[#40536B]
            [html[data-theme='dark']_&]:shadow-[inset_3px_0_0_0_#8297B1]
          "
        />

        {equipmentGroups.map((itemGroup, i) => {
          const count = itemGroup.items.filter((item) =>
            selected.includes(item),
          ).length

          const isActive = i === index

          return (
            <button
              key={itemGroup.title}
              ref={(element) => {
                tabRefs.current[i] = element
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTitle(itemGroup.title)}
              className={`
                relative z-10
                flex h-10 w-full
                items-center justify-between gap-2
                border-b border-[var(--border)]
                px-4
                text-left text-[13px]
                transition-colors duration-200
                last:border-b-0
                focus:outline-none
                focus-visible:bg-[var(--surface-hover)]

                ${
                  isActive
                    ? `
                      font-semibold
                      text-[var(--text-primary)]

                      [html[data-theme='dark']_&]:text-[#E0E6EE]
                    `
                    : `
                      text-[var(--text-secondary)]
                      hover:text-[var(--text-primary)]

                      [html[data-theme='dark']_&]:text-[#B2C0D1]
                      [html[data-theme='dark']_&]:hover:text-[#E0E6EE]
                    `
                }
              `}
            >
              <span className="truncate">
                {itemGroup.title}
              </span>

              {count > 0 ? (
                <CountBadge count={count} />
              ) : (
                <span
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0"
                />
              )}
            </button>
          )
        })}
      </div>

      {/* Pilihan alat */}
      <CardShell active={groupCount > 0}>
        <div
          key={group.title}
          className="anim-pane-in h-full p-5 pt-6"
          role="tabpanel"
          aria-label={group.title}
        >
          <header className="flex min-w-0 items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-serif text-base text-[var(--text-primary)]">
                {group.title}
              </h3>

              <p className="mt-0.5 truncate text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                {[group.subtitle, `${group.items.length} alat`]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {groupCount > 0 && (
                <button
                  type="button"
                  onClick={() => onRemove(group.items)}
                  aria-label={`Hapus semua pilihan ${group.title}`}
                  title="Hapus pilihan"
                  className="
                    flex h-7 w-7 shrink-0
                    items-center justify-center
                    rounded-full
                    text-[var(--text-muted)]
                    transition-colors duration-200
                    hover:bg-[var(--surface-hover)]
                    hover:text-red-500
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#8FA6C1]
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

              {groupCount > 0 && (
                <CountBadge count={groupCount} />
              )}
            </div>
          </header>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {group.items.map((item, i) => (
              <Pop key={item} i={i} step={25}>
                <CheckChip
                  label={item}
                  active={selected.includes(item)}
                  onClick={() => onToggle(item)}
                />
              </Pop>
            ))}
          </div>
        </div>
      </CardShell>
    </div>
  )
}

/* =========================================
   EQUIPMENT PICKER
========================================= */

function EquipmentPicker({
  selected,
  onToggle,
  onRemove,
}) {
  const {
    query,
    setQuery,
    term,
    searching,
    groups,
    total,
  } = useEquipmentSearch()

  const resultsHeight =
    `calc(${equipmentGroups.length * 2.5}rem + 2px)`

  const hasPick = groups.some((group) =>
    group.items.some((item) => selected.includes(item)),
  )

  return (
    <div className="space-y-4">
      <SearchBox
        value={query}
        onChange={setQuery}
        label="Cari alat latihan"
        placeholder="Cari alat atau otot, mis. leg press, dumbbell, dada"
        autoFocus
      />

      <div className={searching ? 'hidden' : undefined}>
        <EquipmentBrowser
          selected={selected}
          onToggle={onToggle}
          onRemove={onRemove}
        />
      </div>

      {searching && (
        <div style={{ height: resultsHeight }}>
          <CardShell active={hasPick}>
            <div className="scroll-soft min-h-0 h-full overflow-y-auto overscroll-contain p-5 pt-6">
              <EquipmentResults
                dense
                groups={groups}
                total={total}
                term={term}
                selected={selected}
                onToggle={onToggle}
                onClear={() => setQuery('')}
              />
            </div>
          </CardShell>
        </div>
      )}
    </div>
  )
}

/* =========================================
   MAIN FILTER BAR
========================================= */

export default function FilterBar({
  limits,
  maxPrices,
  onMaxPrice,
  onClearBudget,
  equipment,
  onToggleEquipment,
  onRemoveEquipment,
  onClearEquipment,
  facilities,
  onToggleFacility,
  onClearFacilities,
  resultCount,
  initialOpen = null,
  onOpenChange,
}) {
  const [open, setOpen] = useState(initialOpen)
  const [closing, setClosing] = useState(false)

  /* =========================================
     REPORT ACTIVE FILTER
  ========================================= */

  useEffect(() => {
    onOpenChange?.(closing ? null : open)
  }, [open, closing, onOpenChange])

  /* =========================================
     FINISH CLOSE ANIMATION
  ========================================= */

  useEffect(() => {
    if (!closing) return

    const timer = setTimeout(() => {
      setOpen(null)
      setClosing(false)
    }, 320)

    return () => clearTimeout(timer)
  }, [closing])

  /* =========================================
     CLOSE PANEL
  ========================================= */

  const close = () => {
    if (open && !closing) {
      setClosing(true)
    }
  }

  /* =========================================
     ESCAPE KEY
  ========================================= */

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && open && !closing) {
        close()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, closing])

  /* =========================================
     TOGGLE FILTER
  ========================================= */

  const toggleOpen = (key) => {
    if (closing) {
      setClosing(false)
      setOpen(key)
      return
    }

    if (open === key) {
      close()
      return
    }

    setOpen(key)
  }

  /* =========================================
     FILTER SUMMARY
  ========================================= */

  const dailyActive = maxPrices.daily < limits.daily.max
  const monthlyActive = maxPrices.monthly < limits.monthly.max
  const budgetActive = dailyActive || monthlyActive

  const budgetSummary = [
    dailyActive && `${rupiah(maxPrices.daily)}/hari`,
    monthlyActive && `${rupiah(maxPrices.monthly)}/bln`,
  ]
    .filter(Boolean)
    .join(' · ')

  /* =========================================
     PANEL ANIMATION CONTROL
  ========================================= */

  const isEquipmentPanel = open === 'equipment'

  const panelExpanded = isEquipmentPanel || (open && !closing)

  const panelTransition = isEquipmentPanel
    ? 'transition-none'
    : `
        transition-[grid-template-rows]
        duration-[320ms]
        ease-[cubic-bezier(0.22,1,0.36,1)]
        motion-reduce:transition-none
      `

  const panelBase =
    `${closing ? 'anim-drop-out' : ''} mt-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm transition-colors duration-300`

  return (
    <div>
      {/* Filter navigation */}
      <div className="relative z-10 grid grid-cols-3 divide-x divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm transition-colors duration-300">
        <Cell
          label="Anggaran"
          value={budgetActive ? budgetSummary : 'Semua harga'}
          active={budgetActive}
          open={open === 'budget' && !closing}
          onClick={() => toggleOpen('budget')}
        />

        <Cell
          label="Alat latihan"
          value={
            equipment.length > 0
              ? `${equipment.length} alat dipilih`
              : 'Semua alat'
          }
          active={equipment.length > 0}
          open={open === 'equipment' && !closing}
          onClick={() => toggleOpen('equipment')}
        />

        <Cell
          label="Fasilitas"
          value={
            facilities.length > 0
              ? `${facilities.length} fasilitas`
              : 'Semua fasilitas'
          }
          active={facilities.length > 0}
          open={open === 'facilities' && !closing}
          onClick={() => toggleOpen('facilities')}
        />
      </div>

      {/* =====================================
          ANIMATED PANEL CONTAINER
      ===================================== */}

      <div
        className={`
          relative z-0
          grid
          ${
            open === 'equipment'
              ? closing
                ? `
                    transition-[grid-template-rows]
                    duration-[320ms]
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    motion-reduce:transition-none
                    grid-rows-[0fr]
                  `
                : 'transition-none grid-rows-[1fr]'
              : `
                  transition-[grid-template-rows]
                  duration-[320ms]
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  motion-reduce:transition-none
                  ${open && !closing
                    ? 'grid-rows-[1fr]'
                    : 'grid-rows-[0fr]'
                  }
                `
          }
        `}
      >
        <div className="min-h-0 overflow-hidden">
          {/* Budget panel */}
          {open === 'budget' && (
            <div
              role="dialog"
              aria-label="Anggaran latihan"
              aria-hidden={closing}
              className={`${panelBase} max-w-xl`}
            >
              <Pop i={0}>
                <PanelHeader
                  title="Anggaran latihan"
                  hint="Atur batas harian dan bulanan sekaligus. Gym harus memenuhi keduanya."
                />
              </Pop>

              <div className="grid gap-4 sm:grid-cols-2">
                <Pop i={1}>
                  <FilterCard
                    title="Harian"
                    subtitle="Per kunjungan"
                    active={dailyActive}
                  >
                    <BudgetSlider
                      limit={limits.daily}
                      maxPrice={maxPrices.daily}
                      onMaxPrice={(value) =>
                        onMaxPrice('daily', value)
                      }
                    />
                  </FilterCard>
                </Pop>

                <Pop i={2}>
                  <FilterCard
                    title="Bulanan"
                    subtitle="Per bulan"
                    active={monthlyActive}
                  >
                    <BudgetSlider
                      limit={limits.monthly}
                      maxPrice={maxPrices.monthly}
                      onMaxPrice={(value) =>
                        onMaxPrice('monthly', value)
                      }
                    />
                  </FilterCard>
                </Pop>
              </div>

              <Pop i={3}>
                <PanelFooter
                  note={
                    budgetActive
                      ? budgetSummary
                      : 'Geser slider ke kanan penuh = tanpa batas'
                  }
                  clearLabel="Atur ulang"
                  onClear={budgetActive ? onClearBudget : undefined}
                  resultCount={resultCount}
                  onDone={close}
                />
              </Pop>
            </div>
          )}

          {/* Equipment panel */}
          {open === 'equipment' && (
            <div
              role="dialog"
              aria-label="Alat latihan"
              aria-hidden={closing}
              className={`
                ${panelBase}
                ${!closing ? 'equipment-panel-enter' : ''}
                equipment-panel-shell
                mx-auto
                max-w-3xl
              `}
            >
              <Pop i={0}>
                <PanelHeader
                  title="Alat latihan"
                  hint="Cari langsung, atau pilih kategori di kiri lalu alatnya di kanan. Hanya gym yang punya semua alat pilihanmu yang ditampilkan."
                />
              </Pop>

              <Pop i={1}>
                <EquipmentPicker
                  selected={equipment}
                  onToggle={onToggleEquipment}
                  onRemove={onRemoveEquipment}
                />
              </Pop>

              <Pop i={3}>
                <PanelFooter
                  note={
                    equipment.length > 0
                      ? `${equipment.length} alat dipilih`
                      : undefined
                  }
                  onClear={
                    equipment.length > 0
                      ? onClearEquipment
                      : undefined
                  }
                  resultCount={resultCount}
                  onDone={close}
                />
              </Pop>
            </div>
          )}

          {/* Facilities panel */}
          {open === 'facilities' && (
            <div
              role="dialog"
              aria-label="Fasilitas"
              aria-hidden={closing}
              className={`${panelBase} ml-auto max-w-md`}
            >
              <Pop i={0}>
                <PanelHeader
                  title="Fasilitas lainnya"
                  hint="Layanan pendukung yang kamu butuhkan."
                />
              </Pop>

              <Pop i={1}>
                <FilterCard
                  title="Fasilitas gym"
                  subtitle="Layanan pendukung"
                  count={facilities.length}
                >
                  <div className="flex flex-wrap gap-2">
                    {facilityList.map((item, index) => (
                      <Pop key={item} i={index} step={25}>
                        <CheckChip
                          label={item}
                          active={facilities.includes(item)}
                          onClick={() => onToggleFacility(item)}
                        />
                      </Pop>
                    ))}
                  </div>
                </FilterCard>
              </Pop>

              <Pop i={3}>
                <PanelFooter
                  note={
                    facilities.length > 0
                      ? `${facilities.length} fasilitas dipilih`
                      : undefined
                  }
                  onClear={
                    facilities.length > 0
                      ? onClearFacilities
                      : undefined
                  }
                  resultCount={resultCount}
                  onDone={close}
                />
              </Pop>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
