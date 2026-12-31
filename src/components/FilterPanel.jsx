
import { useEffect, useId, useState } from 'react'

import { equipmentGroups, facilityList } from '../data/gyms'
import { rupiah } from '../utils/format'

import {
  BudgetSlider,
  CardShell,
  CheckChip,
  CountBadge,
} from './FilterUI'

import { EquipmentResults, SearchBox } from './EquipmentSearch'
import { useEquipmentSearch } from '../hooks/useEquipmentSearch'

/* =========================================
   WAVE ANIMATION WRAPPER
========================================= */

function WaveItem({
  index = 0,
  step = 65,
  className = '',
  children,
}) {
  return (
    <div
      className={`filter-wave-in ${className}`}
      style={{
        animationDelay: `${Math.min(index, 12) * step}ms`,
      }}
    >
      {children}
    </div>
  )
}

/* =========================================
   OPTION ANIMATION
========================================= */

function OptionWaveItem({
  index = 0,
  children,
}) {
  return (
    <div
      className="filter-option-wave inline-flex"
      style={{
        animationDelay: `${Math.min(index, 20) * 45}ms`,
      }}
    >
      {children}
    </div>
  )
}

/* =========================================
   SECTION ICONS
========================================= */

function SectionIcon({ type }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: 'h-5 w-5',
    'aria-hidden': true,
  }

  if (type === 'budget') {
    return (
      <svg {...common}>
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <path d="M3 10h18" />
        <path d="M16 15h2" />
        <path d="M7 6V4h10v2" />
      </svg>
    )
  }

  if (type === 'equipment') {
    return (
      <svg {...common}>
        <path d="M6.5 8v8M4 9.5v5M17.5 8v8M20 9.5v5" />
        <path d="M6.5 12h11M4 12H2m20 0h-2" />
        <path d="M8 9v6m8-6v6" />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
      <path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
    </svg>
  )
}

/* =========================================
   CHEVRON
========================================= */

function Chevron({ open }) {
  return (
    <svg
      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 [html[data-theme='dark']_&]:text-[#B2C0D1] ${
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
   ACCORDION
========================================= */

function Accordion({
  title,
  subtitle,
  count,
  valueLabel,
  icon,
  nested = false,
  open,
  onToggle,
  onClear,
  focusable = true,
  intrinsicRem,
  children,
}) {
  const active = count > 0
  const panelId = useId()

  const [everOpened, setEverOpened] = useState(open)

  useEffect(() => {
    if (open) setEverOpened(true)
  }, [open])

  const header = (
    <div
      className={`flex items-center gap-3 ${
        nested ? 'px-3 py-3' : 'px-4 py-4'
      }`}
    >
      {icon && (
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
            active
              ? `
                bg-[#1B2942] text-white
                [html[data-theme='dark']_&]:bg-[#7188A5]
              `
              : `
                bg-[#F1F4F8] text-[#526985]
                [html[data-theme='dark']_&]:bg-[#43566E]
                [html[data-theme='dark']_&]:text-[#D2DCE8]
              `
          }`}
        >
          <SectionIcon type={icon} />
        </span>
      )}

      <div className="min-w-0 flex-1">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          tabIndex={focusable ? 0 : -1}
          className="block w-full min-w-0 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#8FA6C1] focus-visible:ring-offset-2"
        >
          <span
            className={`block truncate whitespace-nowrap ${
              nested
                ? `
                  text-sm font-medium text-navy
                  [html[data-theme='dark']_&]:text-[#D2DCE8]
                `
                : `
                  text-sm font-semibold text-navy
                  [html[data-theme='dark']_&]:text-[#D2DCE8]
                `
            }`}
          >
            {title}
          </span>
        </button>

        {subtitle && (
          <p
            className="
              mt-0.5 truncate whitespace-nowrap
              text-[10px] font-medium uppercase tracking-[0.12em]
              text-slate-400
              [html[data-theme='dark']_&]:text-[#A9B8CA]
            "
          >
            {subtitle}
          </p>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {active && onClear && (
          <button
            type="button"
            onClick={onClear}
            tabIndex={focusable ? 0 : -1}
            aria-label={`Hapus pilihan ${title}`}
            title={`Hapus pilihan ${title}`}
            className="
              flex h-7 w-7 shrink-0 items-center justify-center
              rounded-full border border-slate-200 bg-white
              text-slate-400 transition-all duration-200
              hover:border-red-200 hover:bg-red-50 hover:text-red-500
              active:scale-90
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-[#8FA6C1]
              [html[data-theme='dark']_&]:border-[#46566B]
              [html[data-theme='dark']_&]:bg-[#40536B]
              [html[data-theme='dark']_&]:text-[#B2C0D1]
              [html[data-theme='dark']_&]:hover:border-red-400/40
              [html[data-theme='dark']_&]:hover:bg-red-400/10
              [html[data-theme='dark']_&]:hover:text-red-300
            "
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="h-3.5 w-3.5"
              aria-hidden="true"
            >
              <path d="m18 6-12 12M6 6l12 12" />
            </svg>
          </button>
        )}

        {valueLabel ? (
          <span
            className="
              max-w-[100px] truncate whitespace-nowrap
              rounded-md bg-[#F1F4F8]
              px-2 py-1 text-[11px] font-semibold
              tabular-nums text-navy
              [html[data-theme='dark']_&]:bg-[#43566E]
              [html[data-theme='dark']_&]:text-[#D2DCE8]
            "
          >
            {valueLabel}
          </span>
        ) : (
          <CountBadge count={count} />
        )}

        <button
          type="button"
          onClick={onToggle}
          aria-label={`${open ? 'Tutup' : 'Buka'} ${title}`}
          aria-expanded={open}
          aria-controls={panelId}
          tabIndex={focusable ? 0 : -1}
          className="
            flex h-7 w-7 shrink-0 items-center justify-center
            rounded-full transition-colors
            hover:bg-slate-100
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-[#8FA6C1]
            [html[data-theme='dark']_&]:hover:bg-[#43566E]
          "
        >
          <Chevron open={open} />
        </button>
      </div>
    </div>
  )

  const body = (
    <div
      id={panelId}
      className={open ? 'anim-expand' : 'hidden'}
      aria-hidden={!open}
    >
      {everOpened ? children : null}
    </div>
  )

  if (nested) {
    return (
      <section
        style={
          intrinsicRem
            ? {
                contentVisibility: 'auto',
                containIntrinsicSize: `auto ${intrinsicRem}rem`,
              }
            : undefined
        }
        className={`overflow-hidden rounded-xl border bg-white transition-colors duration-300 ${
          active
            ? `
              border-[#8FA6C1]/70
              [html[data-theme='dark']_&]:border-[#8297B1]
            `
            : `
              border-slate-200
              [html[data-theme='dark']_&]:border-[#46566B]
            `
        } [html[data-theme='dark']_&]:bg-[#34465D]`}
      >
        {header}
        {body}
      </section>
    )
  }

  return (
    <CardShell active={active}>
      {header}
      {body}
    </CardShell>
  )
}

/* =========================================
   CHIP GROUP
========================================= */

function ChipGroup({
  title,
  subtitle,
  items,
  selected,
  onToggle,
  onClear,
  nested = false,
  parentOpen = true,
  initialOpen = false,
  sectionKey,
  onSectionToggle,
}) {
  const [open, setOpen] = useState(
    () =>
      initialOpen ||
      items.some((item) => selected.includes(item)),
  )

  const count = items.filter((item) =>
    selected.includes(item),
  ).length

  const handleToggle = () => {
    setOpen((current) => {
      const next = !current

      if (sectionKey) {
        onSectionToggle?.(next ? sectionKey : null)
      }

      return next
    })
  }

  return (
    <Accordion
      title={title}
      subtitle={subtitle}
      count={count}
      icon={nested ? undefined : 'facilities'}
      nested={nested}
      open={open}
      onToggle={handleToggle}
      onClear={onClear}
      focusable={parentOpen}
      intrinsicRem={
        nested
          ? open
            ? 3.4 + Math.ceil(items.length / 2.3) * 2.4 + 0.8
            : 3.4
          : undefined
      }
    >
      <div
        className={`flex flex-wrap gap-2 ${
          nested ? 'px-3 pb-3' : 'px-4 pb-4'
        }`}
      >
        {items.map((item, index) => (
          <OptionWaveItem
            key={item}
            index={index}
          >
            <CheckChip
              label={item}
              active={selected.includes(item)}
              onClick={() => onToggle(item)}
              focusable={open && parentOpen}
            />
          </OptionWaveItem>
        ))}
      </div>
    </Accordion>
  )
}

/* =========================================
   EQUIPMENT SECTION
========================================= */

function EquipmentSection({
  equipment,
  onToggle,
  onRemove,
  onClear,
  initialOpen = false,
  onSectionToggle,
}) {
  const [open, setOpen] = useState(
    () => initialOpen || equipment.length > 0,
  )

  const {
    query,
    setQuery,
    term,
    searching,
    groups,
    total,
  } = useEquipmentSearch()

  const handleToggle = () => {
    setOpen((current) => {
      const next = !current
      onSectionToggle?.(next ? 'equipment' : null)
      return next
    })
  }

  return (
    <Accordion
      title="Alat latihan"
      subtitle="Cari atau pilih berdasarkan kategori"
      count={equipment.length}
      icon="equipment"
      open={open}
      onToggle={handleToggle}
      onClear={onClear}
    >
      <div className="px-4 pb-4">
        <SearchBox
          value={query}
          onChange={setQuery}
          label="Cari alat latihan"
          placeholder="Cari alat atau otot, mis. dada"
        />

        {searching && (
          <div className="mt-3">
            <EquipmentResults
              groups={groups}
              total={total}
              term={term}
              selected={equipment}
              onToggle={onToggle}
              onClear={() => setQuery('')}
            />
          </div>
        )}

        <div
          className={
            searching ? 'hidden' : 'mt-3 space-y-2'
          }
        >
          {equipmentGroups.map((group, index) => (
            <WaveItem
              key={group.title}
              index={index}
              step={45}
              className="w-full"
            >
              <ChipGroup
                nested
                parentOpen={open}
                title={group.title}
                subtitle={group.subtitle}
                items={group.items}
                selected={equipment}
                onToggle={onToggle}
                onClear={() => onRemove(group.items)}
              />
            </WaveItem>
          ))}
        </div>
      </div>
    </Accordion>
  )
}

/* =========================================
   BUDGET ITEM
========================================= */

function BudgetItem({
  title,
  subtitle,
  limit,
  maxPrice,
  onMaxPrice,
  parentOpen,
}) {
  const active = maxPrice < limit.max
  const [open, setOpen] = useState(() => active)

  return (
    <Accordion
      nested
      title={title}
      subtitle={subtitle}
      count={active ? 1 : 0}
      valueLabel={active ? rupiah(maxPrice) : undefined}
      open={open}
      onToggle={() => setOpen((current) => !current)}
      onClear={() => onMaxPrice(limit.max)}
      focusable={parentOpen}
      intrinsicRem={open ? 10 : 3.4}
    >
      <div className="px-3 pb-4">
        <BudgetSlider
          limit={limit}
          maxPrice={maxPrice}
          onMaxPrice={onMaxPrice}
        />
      </div>
    </Accordion>
  )
}

/* =========================================
   BUDGET SECTION
========================================= */

function BudgetSection({
  limits,
  maxPrices,
  onMaxPrice,
  onClear,
  initialOpen = false,
  onSectionToggle,
}) {
  const activeCount =
    (maxPrices.daily < limits.daily.max ? 1 : 0) +
    (maxPrices.monthly < limits.monthly.max ? 1 : 0)

  const [open, setOpen] = useState(
    () => initialOpen || activeCount > 0,
  )

  const handleToggle = () => {
    setOpen((current) => {
      const next = !current
      onSectionToggle?.(next ? 'budget' : null)
      return next
    })
  }

  return (
    <Accordion
      title="Anggaran"
      subtitle="Atur batas harga latihan"
      count={activeCount}
      icon="budget"
      open={open}
      onToggle={handleToggle}
      onClear={onClear}
    >
      <div className="space-y-2 px-4 pb-4">
        <WaveItem index={0} step={65}>
          <BudgetItem
            title="Harian"
            subtitle="Per kunjungan"
            limit={limits.daily}
            maxPrice={maxPrices.daily}
            onMaxPrice={(value) => onMaxPrice('daily', value)}
            parentOpen={open}
          />
        </WaveItem>

        <WaveItem index={1} step={65}>
          <BudgetItem
            title="Bulanan"
            subtitle="Per bulan"
            limit={limits.monthly}
            maxPrice={maxPrices.monthly}
            onMaxPrice={(value) => onMaxPrice('monthly', value)}
            parentOpen={open}
          />
        </WaveItem>
      </div>
    </Accordion>
  )
}

/* =========================================
   FILTER PANEL
========================================= */

export default function FilterPanel({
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
  initialSection = null,
  onActiveSectionChange,
}) {
  useEffect(() => {
    onActiveSectionChange?.(initialSection)
  }, [initialSection, onActiveSectionChange])

  const activeBudgetCount =
    (maxPrices.daily < limits.daily.max ? 1 : 0) +
    (maxPrices.monthly < limits.monthly.max ? 1 : 0)

  const activeCount =
    activeBudgetCount + equipment.length + facilities.length

  return (
    <div className="space-y-3 pb-2 pt-1">
      <div className="flex items-center justify-between px-1 pb-1">
        <div>
          <p
            className="
              text-[10px] font-semibold uppercase tracking-[0.16em]
              text-slate-400
              [html[data-theme='dark']_&]:text-[#A9B8CA]
            "
          >
            Preferensi latihan
          </p>

          <p
            className="
              mt-0.5 text-xs text-slate-500
              [html[data-theme='dark']_&]:text-[#B2C0D1]
            "
          >
            Pilih sesuai kebutuhanmu.
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1.5 text-[10px] font-semibold transition-colors ${
            activeCount > 0
              ? `
                bg-[#1B2942] text-white
                [html[data-theme='dark']_&]:bg-[#7188A5]
              `
              : `
                bg-[#E6EAF0] text-[#526985]
                [html[data-theme='dark']_&]:bg-[#43566E]
                [html[data-theme='dark']_&]:text-[#D2DCE8]
              `
          }`}
        >
          {activeCount} aktif
        </span>
      </div>

      <WaveItem index={0} step={75}>
        <BudgetSection
          limits={limits}
          maxPrices={maxPrices}
          onMaxPrice={onMaxPrice}
          onClear={onClearBudget}
          initialOpen={initialSection === 'budget'}
          onSectionToggle={onActiveSectionChange}
        />
      </WaveItem>

      <WaveItem index={1} step={75}>
        <EquipmentSection
          equipment={equipment}
          onToggle={onToggleEquipment}
          onRemove={onRemoveEquipment}
          onClear={onClearEquipment}
          initialOpen={initialSection === 'equipment'}
          onSectionToggle={onActiveSectionChange}
        />
      </WaveItem>

      <WaveItem index={2} step={75}>
        <ChipGroup
          title="Fasilitas lainnya"
          subtitle="Layanan pendukung"
          items={facilityList}
          selected={facilities}
          onToggle={onToggleFacility}
          onClear={onClearFacilities}
          initialOpen={initialSection === 'facilities'}
          sectionKey="facilities"
          onSectionToggle={onActiveSectionChange}
        />
      </WaveItem>
    </div>
  )
}
