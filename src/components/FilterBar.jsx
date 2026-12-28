import { useEffect, useRef, useState } from 'react'
import { equipmentGroups, facilityList } from '../data/gyms'
import { rupiah } from '../utils/format'
import { BudgetSlider, CardShell, CheckChip, CountBadge, FilterCard } from './FilterUI'
import { EquipmentResults, SearchBox } from './EquipmentSearch'
import { useEquipmentSearch } from '../hooks/useEquipmentSearch'

function Chevron({ open }) {
  return (
    <svg
      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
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

function Cell({ label, value, active, open, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      className={`flex flex-col items-start gap-1 px-5 py-3.5 text-left transition-colors first:rounded-l-2xl last:rounded-r-2xl hover:bg-slate-50 ${
        open ? 'bg-slate-50 shadow-[inset_0_-2px_0_0_var(--color-navy)]' : ''
      }`}
    >
      <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
        {label}
      </span>
      <span className="flex w-full items-center justify-between gap-3">
        <span className={`truncate text-sm ${active ? 'font-semibold text-navy' : 'text-slate-500'}`}>
          {value}
        </span>
        <Chevron open={open} />
      </span>
    </button>
  )
}

// pembungkus animasi muncul berurutan (hanya opacity + transform, ringan)
function Pop({ i = 0, className = '', children }) {
  return (
    <div
      className={`anim-chip-in ${className}`}
      style={{ animationDelay: `${Math.min(i, 12) * 22}ms` }}
    >
      {children}
    </div>
  )
}

function PanelHeader({ title, hint }) {
  return (
    <div className="mb-4">
      <h2 className="font-serif text-xl text-navy">{title}</h2>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  )
}

function PanelFooter({ note, clearLabel = 'Hapus pilihan', onClear, resultCount, onDone }) {
  return (
    <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-200 pt-4">
      <div className="flex items-center gap-4 text-xs">
        {note && <span className="font-medium text-navy">{note}</span>}
        {onClear && (
          <button
            type="button"
            onClick={onClear}
            className="text-slate-500 underline-offset-2 transition hover:text-navy hover:underline"
          >
            {clearLabel}
          </button>
        )}
      </div>
      <button
        type="button"
        onClick={onDone}
        className="rounded-lg bg-navy px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
      >
        Lihat {resultCount} gym
      </button>
    </div>
  )
}

// kategori di kiri (ringkas), daftar alat di kanan
function EquipmentBrowser({ selected, onToggle, onRemove }) {
  // mulai dari kategori pertama yang sudah punya pilihan, atau kategori pertama
  const [activeTitle, setActiveTitle] = useState(() => {
    const withPick = equipmentGroups.find((g) => g.items.some((i) => selected.includes(i)))
    return (withPick ?? equipmentGroups[0]).title
  })
  const tabRefs = useRef([])

  const index = equipmentGroups.findIndex((g) => g.title === activeTitle)
  const group = equipmentGroups[index]
  const groupCount = group.items.filter((i) => selected.includes(i)).length

  // panah atas/bawah berpindah kategori
  const onKeyDown = (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const step = e.key === 'ArrowDown' ? 1 : -1
    const next = (index + step + equipmentGroups.length) % equipmentGroups.length
    setActiveTitle(equipmentGroups[next].title)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="grid grid-cols-[15rem_1fr] items-stretch gap-4">
      {/* Kiri: daftar kategori */}
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label="Kategori alat"
        onKeyDown={onKeyDown}
        className="relative overflow-hidden rounded-xl border border-slate-200 bg-white"
      >
        {/* penanda aktif yang bergeser halus */}
        <span
          aria-hidden="true"
          style={{ transform: `translateY(${index * 2.5}rem)` }}
          className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-slate-50 shadow-[inset_3px_0_0_0_var(--color-navy)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
        />

        {equipmentGroups.map((g, i) => {
          const count = g.items.filter((item) => selected.includes(item)).length
          const isActive = i === index
          return (
            <button
              key={g.title}
              ref={(el) => (tabRefs.current[i] = el)}
              type="button"
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTitle(g.title)}
              className={`relative z-10 flex h-10 w-full items-center justify-between gap-2 border-b border-slate-100 px-4 text-left text-[13px] transition-colors last:border-b-0 focus:outline-none focus-visible:bg-slate-50 ${
                isActive ? 'font-semibold text-navy' : 'text-slate-600 hover:text-navy'
              }`}
            >
              <span className="truncate">{g.title}</span>
              {count > 0 ? (
                <CountBadge count={count} />
              ) : (
                <span aria-hidden="true" className="h-5 w-5 shrink-0" />
              )}
            </button>
          )
        })}
      </div>

      {/* Kanan: daftar alat kategori yang dipilih */}
      <CardShell active={groupCount > 0} className="h-full p-5 pt-6">
        <div key={group.title} className="anim-pane-in" role="tabpanel" aria-label={group.title}>
          <header className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-serif text-base text-navy">{group.title}</h3>
              <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-slate-400">
                {[group.subtitle, `${group.items.length} alat`].filter(Boolean).join(' · ')}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => onRemove(group.items)}
                disabled={groupCount === 0}
                tabIndex={groupCount > 0 ? 0 : -1}
                aria-hidden={groupCount === 0}
                className={`px-1 py-1 text-[11px] text-slate-500 underline-offset-2 transition hover:text-navy hover:underline ${
                  groupCount > 0 ? '' : 'invisible'
                }`}
              >
                Hapus pilihan
              </button>
              {groupCount > 0 ? (
                <CountBadge count={groupCount} />
              ) : (
                <span aria-hidden="true" className="h-5 w-5" />
              )}
            </div>
          </header>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {group.items.map((item, i) => (
              <span
                key={item}
                className="anim-chip-in"
                style={{ animationDelay: `${Math.min(i, 12) * 22}ms` }}
              >
                <CheckChip
                  label={item}
                  active={selected.includes(item)}
                  onClick={() => onToggle(item)}
                />
              </span>
            ))}
          </div>
        </div>
      </CardShell>
    </div>
  )
}

// kotak cari di atas; saat mencari, hasil menggantikan tampilan kategori
function EquipmentPicker({ selected, onToggle, onRemove }) {
  const { query, setQuery, term, searching, groups, total } = useEquipmentSearch()

  // tinggi sama dengan daftar kategori (10 baris x 2.5rem + garis tepi),
  // jadi panel tidak naik-turun saat hasil berubah di setiap ketikan
  const resultsHeight = `calc(${equipmentGroups.length * 2.5}rem + 2px)`
  const hasPick = groups.some((g) => g.items.some((i) => selected.includes(i)))

  return (
    <div className="space-y-4">
      <SearchBox
        value={query}
        onChange={setQuery}
        label="Cari alat latihan"
        placeholder="Cari alat atau otot, mis. leg press, dumbbell, dada"
        autoFocus
      />

      {/* disembunyikan, bukan dibongkar: kategori yang terakhir dibuka tetap diingat */}
      <div className={searching ? 'hidden' : undefined}>
        <EquipmentBrowser selected={selected} onToggle={onToggle} onRemove={onRemove} />
      </div>

      {searching && (
        <div style={{ height: resultsHeight }}>
          <CardShell active={hasPick} className="flex h-full flex-col p-5 pt-6">
            <div className="scroll-soft min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">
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
}) {
  const [open, setOpen] = useState(null)
  const barRef = useRef(null)

  // klik di luar atau tekan Esc menutup panel
  useEffect(() => {
    const onDown = (e) => {
      if (barRef.current && !barRef.current.contains(e.target)) setOpen(null)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const toggleOpen = (key) => setOpen(open === key ? null : key)
  const close = () => setOpen(null)

  const dailyActive = maxPrices.daily < limits.daily.max
  const monthlyActive = maxPrices.monthly < limits.monthly.max
  const budgetActive = dailyActive || monthlyActive

  const budgetSummary = [
    dailyActive && `${rupiah(maxPrices.daily)}/hari`,
    monthlyActive && `${rupiah(maxPrices.monthly)}/bln`,
  ]
    .filter(Boolean)
    .join(' · ')

  // panel ikut aliran halaman (tidak melayang), jadi footer halaman tidak tertimpa
  const panelBase = 'anim-drop-in mt-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'

  return (
    <div ref={barRef}>
      <div className="grid grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
        <Cell
          label="Anggaran"
          value={budgetActive ? budgetSummary : 'Semua harga'}
          active={budgetActive}
          open={open === 'budget'}
          onClick={() => toggleOpen('budget')}
        />
        <Cell
          label="Alat latihan"
          value={equipment.length > 0 ? `${equipment.length} alat dipilih` : 'Semua alat'}
          active={equipment.length > 0}
          open={open === 'alat'}
          onClick={() => toggleOpen('alat')}
        />
        <Cell
          label="Fasilitas"
          value={facilities.length > 0 ? `${facilities.length} fasilitas` : 'Semua fasilitas'}
          active={facilities.length > 0}
          open={open === 'fasilitas'}
          onClick={() => toggleOpen('fasilitas')}
        />
      </div>

      {/* Panel anggaran: harian dan bulanan aktif bersamaan */}
      {open === 'budget' && (
        <div role="dialog" aria-label="Anggaran latihan" className={`${panelBase} max-w-xl`}>
          <PanelHeader
            title="Anggaran latihan"
            hint="Atur batas harian dan bulanan sekaligus. Gym harus memenuhi keduanya."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Pop i={0} className="[&>section]:h-full">
              <FilterCard title="Harian" subtitle="Per kunjungan" active={dailyActive}>
                <BudgetSlider
                  limit={limits.daily}
                  maxPrice={maxPrices.daily}
                  onMaxPrice={(v) => onMaxPrice('daily', v)}
                />
              </FilterCard>
            </Pop>
            <Pop i={2} className="[&>section]:h-full">
              <FilterCard title="Bulanan" subtitle="Per bulan" active={monthlyActive}>
                <BudgetSlider
                  limit={limits.monthly}
                  maxPrice={maxPrices.monthly}
                  onMaxPrice={(v) => onMaxPrice('monthly', v)}
                />
              </FilterCard>
            </Pop>
          </div>
          <PanelFooter
            note={budgetActive ? budgetSummary : 'Geser slider ke kanan penuh = tanpa batas'}
            clearLabel="Atur ulang"
            onClear={budgetActive ? onClearBudget : undefined}
            resultCount={resultCount}
            onDone={close}
          />
        </div>
      )}

      {/* Panel alat: kompak, rata tengah */}
      {open === 'alat' && (
        <div role="dialog" aria-label="Alat latihan" className={`${panelBase} mx-auto max-w-3xl`}>
          <PanelHeader
            title="Alat latihan"
            hint="Cari langsung, atau pilih kategori di kiri lalu alatnya di kanan. Hanya gym yang punya semua alat pilihanmu yang ditampilkan."
          />
          <EquipmentPicker
            selected={equipment}
            onToggle={onToggleEquipment}
            onRemove={onRemoveEquipment}
          />
          <PanelFooter
            note={equipment.length > 0 ? `${equipment.length} alat dipilih` : undefined}
            onClear={equipment.length > 0 ? onClearEquipment : undefined}
            resultCount={resultCount}
            onDone={close}
          />
        </div>
      )}

      {/* Panel fasilitas: satu kartu */}
      {open === 'fasilitas' && (
        <div role="dialog" aria-label="Fasilitas" className={`${panelBase} ml-auto max-w-md`}>
          <PanelHeader title="Fasilitas lainnya" hint="Layanan pendukung yang kamu butuhkan." />
          <FilterCard title="Fasilitas gym" subtitle="Layanan pendukung" count={facilities.length}>
            <div className="flex flex-wrap gap-2">
              {facilityList.map((item, i) => (
                <Pop key={item} i={i}>
                  <CheckChip
                    label={item}
                    active={facilities.includes(item)}
                    onClick={() => onToggleFacility(item)}
                  />
                </Pop>
              ))}
            </div>
          </FilterCard>
          <PanelFooter
            note={facilities.length > 0 ? `${facilities.length} fasilitas dipilih` : undefined}
            onClear={facilities.length > 0 ? onClearFacilities : undefined}
            resultCount={resultCount}
            onDone={close}
          />
        </div>
      )}
    </div>
  )
}