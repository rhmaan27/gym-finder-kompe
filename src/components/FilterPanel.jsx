import { useState } from 'react'
import { equipmentGroups, facilityList } from '../data/gyms'
import { rupiah } from '../utils/format'
import { BudgetSlider, CardShell, CheckChip, CountBadge } from './FilterUI'
import { EquipmentResults, SearchBox } from './EquipmentSearch'
import { useEquipmentSearch } from '../hooks/useEquipmentSearch'

function Chevron({ open }) {
  return (
    <svg
      className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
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

// kartu yang bisa dibuka-tutup; tombol "Hapus pilihan" ada di samping judul
function Accordion({
  title,
  subtitle,
  count,
  valueLabel,
  nested = false,
  open,
  onToggle,
  onClear,
  focusable = true,
  intrinsicRem,
  children,
}) {
  const active = count > 0

  const header = (
    <div className={`flex items-start gap-2 ${nested ? 'px-3 py-3' : 'px-4 pb-3 pt-5'}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        tabIndex={focusable ? 0 : -1}
        className="min-w-0 flex-1 text-left"
      >
        <span
          className={`block ${
            nested ? 'text-sm font-medium text-navy' : 'font-serif text-base text-navy'
          }`}
        >
          {title}
        </span>
        {subtitle && (
          <span className="mt-0.5 block text-[11px] font-medium uppercase tracking-wider text-slate-400">
            {subtitle}
          </span>
        )}
      </button>

      <div className="flex shrink-0 items-center gap-2 pt-0.5">
        {active && onClear && (
          <button
            type="button"
            onClick={onClear}
            tabIndex={focusable ? 0 : -1}
            className="px-1 py-1 text-[11px] text-slate-500 underline-offset-2 transition hover:text-navy hover:underline"
          >
            Hapus pilihan
          </button>
        )}
        {valueLabel ? (
          <span className="text-xs font-semibold text-navy">{valueLabel}</span>
        ) : (
          <CountBadge count={count} />
        )}
        <button
          type="button"
          onClick={onToggle}
          tabIndex={-1}
          aria-hidden="true"
          className="flex h-6 w-6 items-center justify-center"
        >
          <Chevron open={open} />
        </button>
      </div>
    </div>
  )

  // tertutup = display:none (tidak ikut layout/paint); terbuka = fade ringan
  // (hanya opacity/transform, jalan di GPU, tidak memicu layout ulang tiap frame)
  // isi baru dibuat saat pertama kali dibuka, lalu dipertahankan (hanya disembunyikan)
  // supaya status kategori anak tidak hilang dan puluhan chip tidak dirender di awal
  const [everOpened, setEverOpened] = useState(open)
  if (open && !everOpened) setEverOpened(true)

  const body = (
    <div className={open ? 'anim-expand' : 'hidden'} aria-hidden={!open}>
      {everOpened ? children : null}
    </div>
  )

  if (nested) {
    return (
      <section
        // bagian yang di luar layar tidak dirender/dipaint sampai mendekati layar
        // (scroll jauh lebih ringan di HP); intrinsicRem = perkiraan tinggi saat dilewati
        style={
          intrinsicRem
            ? { contentVisibility: 'auto', containIntrinsicSize: `auto ${intrinsicRem}rem` }
            : undefined
        }
        className={`rounded-lg border bg-white transition-colors duration-200 ${
          active ? 'border-navy/40' : 'border-slate-200'
        }`}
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

// satu kategori berisi chip
function ChipGroup({
  title,
  subtitle,
  items,
  selected,
  onToggle,
  onClear,
  nested = false,
  parentOpen = true,
}) {
  // kategori yang sudah ada pilihannya langsung terbuka
  const [open, setOpen] = useState(() => items.some((i) => selected.includes(i)))
  const count = items.filter((i) => selected.includes(i)).length

  return (
    <Accordion
      title={title}
      subtitle={subtitle}
      count={count}
      nested={nested}
      open={open}
      onToggle={() => setOpen(!open)}
      onClear={onClear}
      focusable={parentOpen}
      intrinsicRem={nested ? (open ? 3.4 + Math.ceil(items.length / 2.3) * 2.4 + 0.8 : 3.4) : undefined}
    >
      <div className={`flex flex-wrap gap-2 ${nested ? 'px-3 pb-3' : 'px-4 pb-4'}`}>
        {items.map((item) => (
          <CheckChip
            key={item}
            label={item}
            active={selected.includes(item)}
            onClick={() => onToggle(item)}
            focusable={open && parentOpen}
          />
        ))}
      </div>
    </Accordion>
  )
}

// "Alat latihan" sebagai kategori induk; di dalamnya kotak cari dan sub-kategori per otot
function EquipmentSection({ equipment, onToggle, onRemove, onClear }) {
  const [open, setOpen] = useState(() => equipment.length > 0)
  const { query, setQuery, term, searching, groups, total } = useEquipmentSearch()

  return (
    <Accordion
      title="Alat latihan"
      subtitle="Cari atau pilih per kategori"
      count={equipment.length}
      open={open}
      onToggle={() => setOpen(!open)}
      onClear={onClear}
    >
      <div className="px-3 pb-3">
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

        {/* disembunyikan (display:none), bukan dibongkar: tidak ikut layout/paint,
            tetapi status buka-tutup tiap kategori tidak hilang setelah pencarian dihapus */}
        <div className={searching ? 'hidden' : 'mt-3 space-y-2'}>
          {equipmentGroups.map((group) => (
            <ChipGroup
              key={group.title}
              nested
              parentOpen={open}
              title={group.title}
              subtitle={group.subtitle}
              items={group.items}
              selected={equipment}
              onToggle={onToggle}
              onClear={() => onRemove(group.items)}
            />
          ))}
        </div>
      </div>
    </Accordion>
  )
}

// satu jenis anggaran (harian atau bulanan) berisi slider
function BudgetItem({ title, subtitle, limit, maxPrice, onMaxPrice, parentOpen }) {
  const active = maxPrice < limit.max
  // yang sudah punya batas langsung terbuka
  const [open, setOpen] = useState(() => active)

  return (
    <Accordion
      nested
      title={title}
      subtitle={subtitle}
      count={active ? 1 : 0}
      valueLabel={active ? rupiah(maxPrice) : undefined}
      open={open}
      onToggle={() => setOpen(!open)}
      onClear={() => onMaxPrice(limit.max)}
      focusable={parentOpen}
      intrinsicRem={open ? 10 : 3.4}
    >
      <div className="px-3 pb-4">
        <BudgetSlider limit={limit} maxPrice={maxPrice} onMaxPrice={onMaxPrice} />
      </div>
    </Accordion>
  )
}

// "Anggaran" sebagai kategori induk; harian dan bulanan aktif bersamaan
function BudgetSection({ limits, maxPrices, onMaxPrice, onClear }) {
  const activeCount =
    (maxPrices.daily < limits.daily.max ? 1 : 0) + (maxPrices.monthly < limits.monthly.max ? 1 : 0)
  const [open, setOpen] = useState(() => activeCount > 0)

  return (
    <Accordion
      title="Anggaran"
      subtitle="Harian dan bulanan"
      count={activeCount}
      open={open}
      onToggle={() => setOpen(!open)}
      onClear={onClear}
    >
      <div className="space-y-2 px-3 pb-3">
        <BudgetItem
          title="Harian"
          subtitle="Per kunjungan"
          limit={limits.daily}
          maxPrice={maxPrices.daily}
          onMaxPrice={(v) => onMaxPrice('daily', v)}
          parentOpen={open}
        />
        <BudgetItem
          title="Bulanan"
          subtitle="Per bulan"
          limit={limits.monthly}
          maxPrice={maxPrices.monthly}
          onMaxPrice={(v) => onMaxPrice('monthly', v)}
          parentOpen={open}
        />
      </div>
    </Accordion>
  )
}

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
}) {
  return (
    <div className="space-y-3 pt-4">
      {/* Anggaran: induk, lalu harian/bulanan, lalu slider */}
      <BudgetSection
        limits={limits}
        maxPrices={maxPrices}
        onMaxPrice={onMaxPrice}
        onClear={onClearBudget}
      />

      {/* Alat latihan: induk, lalu sub-kategori, lalu chip */}
      <EquipmentSection
        equipment={equipment}
        onToggle={onToggleEquipment}
        onRemove={onRemoveEquipment}
        onClear={onClearEquipment}
      />

      {/* Fasilitas */}
      <ChipGroup
        title="Fasilitas lainnya"
        subtitle="Layanan pendukung"
        items={facilityList}
        selected={facilities}
        onToggle={onToggleFacility}
        onClear={onClearFacilities}
      />
    </div>
  )
}