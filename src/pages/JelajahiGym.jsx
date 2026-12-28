import { useCallback, useMemo, useState } from 'react'
import GymCard from '../components/GymCard'
import GymModal from '../components/GymModal'
import FilterPanel from '../components/FilterPanel'
import FilterBar from '../components/FilterBar'
import FilterSheet from '../components/FilterSheet'
import ActiveFilters from '../components/ActiveFilters'
import Reveal from '../components/Reveal'
import { useGyms } from '../hooks/useGyms'
import { rupiah } from '../utils/format'

const limits = {
  daily: { max: 100000, step: 5000 },
  monthly: { max: 500000, step: 25000 },
}

const defaultPrices = { daily: limits.daily.max, monthly: limits.monthly.max }

export default function JelajahiGym() {
  const { gyms, loading, error } = useGyms()
  const [search, setSearch] = useState('')
  const [maxPrices, setMaxPrices] = useState(defaultPrices)
  const [equipment, setEquipment] = useState([])
  const [facilities, setFacilities] = useState([])
  const [sortBy, setSortBy] = useState('monthly')
  const [selectedGym, setSelectedGym] = useState(null)
  const [showFilter, setShowFilter] = useState(false)

  const dailyActive = maxPrices.daily < limits.daily.max
  const monthlyActive = maxPrices.monthly < limits.monthly.max

  // handler stabil (tidak berubah antar render), memakai pembaruan fungsional
  const flip = (prev, item) =>
    prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]

  const toggleEquipment = useCallback((item) => setEquipment((prev) => flip(prev, item)), [])
  const toggleFacility = useCallback((item) => setFacilities((prev) => flip(prev, item)), [])

  const setMaxPrice = useCallback(
    (type, value) => setMaxPrices((prev) => ({ ...prev, [type]: value })),
    []
  )

  const resetBudget = () => setMaxPrices(defaultPrices)

  const resetFilters = () => {
    resetBudget()
    setEquipment([])
    setFacilities([])
  }

  const resetAll = () => {
    setSearch('')
    resetFilters()
  }

  const activeCount =
    equipment.length + facilities.length + (dailyActive ? 1 : 0) + (monthlyActive ? 1 : 0)

  const activeChips = [
    ...(dailyActive
      ? [
          {
            key: 'price-daily',
            label: `Harian ≤ ${rupiah(maxPrices.daily)}`,
            onRemove: () => setMaxPrice('daily', limits.daily.max),
          },
        ]
      : []),
    ...(monthlyActive
      ? [
          {
            key: 'price-monthly',
            label: `Bulanan ≤ ${rupiah(maxPrices.monthly)}`,
            onRemove: () => setMaxPrice('monthly', limits.monthly.max),
          },
        ]
      : []),
    ...equipment.map((item) => ({
      key: `e-${item}`,
      label: item,
      onRemove: () => toggleEquipment(item),
    })),
    ...facilities.map((item) => ({
      key: `f-${item}`,
      label: item,
      onRemove: () => toggleFacility(item),
    })),
  ]

  const sortKey = sortBy === 'daily' ? 'dailyPrice' : 'monthlyPrice'

  const results = useMemo(
    () =>
      gyms
        .filter((g) => (g.name + ' ' + g.area).toLowerCase().includes(search.toLowerCase()))
        // harga kosong tidak dianggap memenuhi anggaran
        .filter((g) => !dailyActive || (g.dailyPrice != null && g.dailyPrice <= maxPrices.daily))
        .filter(
          (g) => !monthlyActive || (g.monthlyPrice != null && g.monthlyPrice <= maxPrices.monthly)
        )
        .filter((g) => equipment.every((e) => g.equipment.includes(e)))
        .filter((g) => facilities.every((f) => g.facilities.includes(f)))
        .sort((a, b) =>
          sortBy === 'name'
            ? a.name.localeCompare(b.name)
            : (a[sortKey] ?? Infinity) - (b[sortKey] ?? Infinity)
        ),
    [gyms, search, dailyActive, monthlyActive, maxPrices, equipment, facilities, sortBy, sortKey]
  )

  const filterProps = {
    limits,
    maxPrices,
    onMaxPrice: setMaxPrice,
    onClearBudget: resetBudget,
    equipment,
    onToggleEquipment: toggleEquipment,
    onRemoveEquipment: (items) =>
      setEquipment((prev) => prev.filter((x) => !items.includes(x))),
    onClearEquipment: () => setEquipment([]),
    facilities,
    onToggleFacility: toggleFacility,
    onClearFacilities: () => setFacilities([]),
    resultCount: results.length,
  }

  if (loading) return <p className="mx-auto max-w-6xl px-6 py-12 text-slate-500">Memuat data gym...</p>
  if (error) return <p className="mx-auto max-w-6xl px-6 py-12 text-red-600">Gagal memuat data: {error}</p>

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 sm:py-12">
      <Reveal>
        <p className="text-xs font-medium uppercase tracking-wide text-sky-800">
          Temukan ruang latihanmu
        </p>
        <h1 className="mt-2 font-serif text-3xl text-navy sm:text-4xl">Gym di Bandar Lampung</h1>
      </Reveal>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Cari nama gym atau area..."
        className="mt-6 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-navy sm:mt-8"
      />

      {/* bilah filter: hanya desktop */}
      <div className="mt-5 hidden lg:block">
        <FilterBar {...filterProps} />
      </div>

      <ActiveFilters chips={activeChips} onReset={resetFilters} />

      <section className="mt-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xl font-medium text-navy">{results.length} gym ditemukan</p>
            <p className="text-xs text-slate-500">Hanya gym yang punya semua alat pilihanmu.</p>
          </div>

          <div className="flex items-center gap-2">
            {/* Tombol filter: hanya mobile */}
            <button
              onClick={() => setShowFilter(true)}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-navy transition hover:border-slate-300 lg:hidden"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M7 12h10M10 17h4" />
              </svg>
              Filter
              {activeCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-navy px-1.5 text-[11px] font-medium text-white">
                  {activeCount}
                </span>
              )}
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Urutkan"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-navy"
            >
              <option value="monthly">Bulanan terendah</option>
              <option value="daily">Harian terendah</option>
              <option value="name">Nama A–Z</option>
            </select>
          </div>
        </div>

        {results.length > 0 ? (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {results.map((gym, index) => (
              <Reveal key={gym.id} delay={(index % 3) * 80} className="grid">
                <GymCard gym={gym} onSelect={setSelectedGym} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-10 text-center">
            <p className="text-navy">Tidak ada gym yang cocok.</p>
            <p className="mt-1 text-sm text-slate-500">Coba kurangi filter alat atau anggaran.</p>
            <button
              onClick={resetAll}
              className="mt-4 rounded-lg bg-navy px-4 py-2 text-sm text-white"
            >
              Hapus semua filter
            </button>
          </div>
        )}
      </section>

      {showFilter && (
        <FilterSheet
          onClose={() => setShowFilter(false)}
          onReset={resetFilters}
          activeCount={activeCount}
          resultCount={results.length}
        >
          <FilterPanel {...filterProps} />
        </FilterSheet>
      )}

      {selectedGym && (
        <GymModal
          gym={selectedGym}
          selectedEquipment={equipment}
          selectedFacilities={facilities}
          onClose={() => setSelectedGym(null)}
        />
      )}
    </div>
  )
}