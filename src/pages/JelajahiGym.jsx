import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import {
  useLocation,
  useSearchParams,
} from 'react-router-dom'

import GymCard from '../components/GymCard'
import GymModal from '../components/GymModal'
import FilterPanel from '../components/FilterPanel'
import FilterBar from '../components/FilterBar'
import FilterSheet from '../components/FilterSheet'
import ActiveFilters from '../components/ActiveFilters'
import Reveal from '../components/Reveal'
import FilterResultToast from '../components/FilterResultToast'

import { useGyms } from '../hooks/useGyms'
import { rupiah } from '../utils/format'

const limits = {
  daily: { max: 100000, step: 5000 },
  monthly: { max: 500000, step: 25000 },
}

const defaultPrices = {
  daily: limits.daily.max,
  monthly: limits.monthly.max,
}

const validFocusTargets = [
  'budget',
  'equipment',
  'facilities',
]

/* =========================================
   ANIMATED RESULT COUNTER
========================================= */

function AnimatedCount({ value }) {
  const [displayValue, setDisplayValue] = useState(value)

  const displayRef = useRef(value)
  const previousValueRef = useRef(value)

  useEffect(() => {
    if (previousValueRef.current === value) return

    previousValueRef.current = value

    const startValue = displayRef.current

    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
    ) {
      displayRef.current = value
      setDisplayValue(value)
      return
    }

    let animationFrame
    let startTime = null

    const duration = 650
    const difference = value - startValue

    const animate = (time) => {
      if (startTime === null) {
        startTime = time
      }

      const progress = Math.min(
        (time - startTime) / duration,
        1,
      )

      const eased = 1 - Math.pow(1 - progress, 4)

      const nextValue = Math.round(
        startValue + difference * eased,
      )

      displayRef.current = nextValue
      setDisplayValue(nextValue)

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      } else {
        displayRef.current = value
        setDisplayValue(value)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationFrame)
    }
  }, [value])

  return <>{displayValue}</>
}

/* =========================================
   FILTER ICON
========================================= */

function FilterIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      <path d="M4 7h16" />
      <path d="M7 12h10" />
      <path d="M10 17h4" />

      <circle
        cx="8"
        cy="7"
        r="1.5"
        fill="currentColor"
        stroke="none"
      />

      <circle
        cx="15"
        cy="12"
        r="1.5"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}

/* =========================================
   SORT ICON
========================================= */

function SortIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[17px] w-[17px]"
      aria-hidden="true"
    >
      <path d="M8 5v14" />
      <path d="m4 9 4-4 4 4" />
      <path d="M16 19V5" />
      <path d="m12 15 4 4 4-4" />
    </svg>
  )
}

/* =========================================
   SORT CONTROL
========================================= */

function SortControl({ sortBy, onChange }) {
  return (
    <div className="relative min-w-[174px]">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#526985]">
        <SortIcon />
      </span>

      <select
        value={sortBy}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Urutkan hasil gym"
        className="
          w-full appearance-none
          rounded-xl
          border border-[#D8E0EA]
          bg-white
          py-3 pl-10 pr-9
          text-xs font-semibold
          text-[#1B2942]
          shadow-[0_2px_8px_rgba(27,41,66,0.035)]
          outline-none
          transition-all
          duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          hover:-translate-y-0.5
          hover:border-[#8FA6C1]
          hover:shadow-[0_5px_14px_rgba(27,41,66,0.08)]
          focus:border-[#526985]
          focus:ring-2
          focus:ring-[#8FA6C1]/20
          motion-reduce:translate-y-0
          motion-reduce:transition-none
        "
      >
        <option value="monthly">Bulanan terendah</option>
        <option value="daily">Harian terendah</option>
        <option value="name">Nama A–Z</option>
      </select>

      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
        aria-hidden="true"
      >
        <path d="m7 10 5 5 5-5" />
      </svg>
    </div>
  )
}

/* =========================================
   PROFESSIONAL RESULTS SUMMARY
========================================= */

function ResultsSummary({ count, summaryRef }) {
  return (
    <div
      ref={summaryRef}
      className="
        relative flex w-full min-w-0 items-center gap-3.5
        overflow-hidden
        rounded-2xl
        border border-[var(--border)]
        bg-gradient-to-br from-[var(--surface-raised)] via-[var(--surface-secondary)] to-[var(--surface)]
        px-4 py-4
        shadow-[0_3px_14px_rgba(27,41,66,0.045)]
        transition-[background,border-color] duration-500
        sm:gap-4 sm:px-5 sm:py-4
        lg:min-h-[116px] lg:px-6
      "
    >
      {/* Ornamen desktop */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-y-0 right-0 hidden
          w-[68%] overflow-hidden
          lg:block
        "
      >
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: `
              radial-gradient(circle, var(--text-muted) 1.2px, transparent 1.7px),
              radial-gradient(circle, var(--text-muted) 1px, transparent 1.5px)
            `,
            backgroundSize: '34px 34px, 51px 51px',
            backgroundPosition: '0 0, 17px 17px',
          }}
        />

        {/* Orbit pertama */}
        <div className="absolute -right-8 -top-24 h-64 w-64 animate-rotate-dots">
          <div className="absolute inset-0 rounded-full border border-[var(--text-muted)]/20" />
          <div className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--surface)] bg-[#526985] shadow-[0_0_0_3px_rgba(143,166,193,0.18)]" />
        </div>

        {/* Orbit kedua */}
        <div className="absolute right-16 -top-16 h-48 w-48 animate-rotate-dots [animation-duration:60s]">
          <div className="absolute inset-0 rounded-full border border-[var(--text-muted)]/20" />
          <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8FA6C1] ring-4 ring-[#8FA6C1]/10" />
        </div>

        {/* Orbit ketiga */}
        <div className="absolute right-44 -bottom-24 h-56 w-56 animate-rotate-dots [animation-duration:75s] [animation-direction:reverse]">
          <div className="absolute inset-0 rounded-full border border-[var(--text-muted)]/15" />
          <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#526985]/70" />
        </div>

        {/* Orbit keempat */}
        <div className="absolute right-[42%] -top-20 h-44 w-44 animate-rotate-dots [animation-duration:55s]">
          <div className="absolute inset-0 rounded-full border border-[var(--text-muted)]/15" />
          <div className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8FA6C1]" />
        </div>

        {/* Gradasi transisi */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(
                to right,
                var(--surface-secondary) 0%,
                color-mix(in srgb, var(--surface-secondary) 82%, transparent) 12%,
                color-mix(in srgb, var(--surface-secondary) 12%, transparent) 48%,
                transparent 100%
              )
            `,
          }}
        />
      </div>

      {/* Ornamen mobile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-12 h-32 w-32 rounded-full border border-[var(--text-muted)]/15 lg:hidden"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-7 h-24 w-24 rounded-full border border-[var(--text-muted)]/15 lg:hidden"
      />

      {/* Angka hasil */}
      <Reveal delay={100} className="relative z-10 shrink-0">
        <div className="relative grid h-[68px] w-[68px] place-items-center overflow-hidden rounded-[17px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_3px_12px_rgba(27,41,66,0.06)] transition-[background-color,border-color] duration-500 sm:h-[72px] sm:w-[72px]">
          <span className="font-[Lora] text-[34px] font-semibold leading-none tracking-[-0.06em] text-[var(--text-primary)] tabular-nums transition-colors duration-500">
            <AnimatedCount value={count} />
          </span>

          <span className="absolute bottom-[7px] h-[3px] w-5 rounded-full bg-[#8FA6C1]" />
        </div>
      </Reveal>

      {/* Teks */}
      <div className="relative z-10 min-w-0 py-0.5">
        <Reveal delay={250}>
          <p className="mb-1 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)] transition-colors duration-500">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8FA6C1]" />
            Hasil pencarian
          </p>
        </Reveal>

        <Reveal delay={400}>
          <h2 className="text-[15px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] transition-colors duration-500 sm:text-base">
            Gym ditemukan
          </h2>
        </Reveal>

        <Reveal delay={550}>
          <p className="mt-1 max-w-[260px] text-[11px] leading-[1.5] text-[var(--text-muted)] transition-colors duration-500 sm:text-xs">
            Hanya gym yang punya semua alat pilihanmu.
          </p>
        </Reveal>
      </div>
    </div>
  )
}

/* =========================================
   MOBILE FILTER BUTTON
========================================= */

function MobileFilterButton({
  onClick,
  activeCount,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={
        activeCount > 0
          ? `Buka filter, ${activeCount} filter aktif`
          : 'Buka filter pencarian'
      }
      className="
        group relative
        inline-flex items-center justify-center gap-2.5
        rounded-xl
        border border-[#263B5C]
        bg-gradient-to-br from-[#263B5C] to-[#1B2942]
        px-4 py-3
        text-xs font-semibold text-white
        shadow-[0_5px_16px_rgba(27,41,66,0.15)]
        transition-all
        duration-500
        ease-[cubic-bezier(0.22,1,0.36,1)]
        hover:-translate-y-0.5
        hover:shadow-[0_9px_22px_rgba(27,41,66,0.22)]
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[#8FA6C1]
        focus-visible:ring-offset-2
        active:translate-y-0
        motion-reduce:translate-y-0
        motion-reduce:transition-none
      "
    >
      <FilterIcon />

      <span>Filter</span>

      {activeCount > 0 && (
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold tabular-nums text-[#1B2942]">
          {activeCount}
        </span>
      )}

      <span className="pointer-events-none absolute inset-0 rounded-xl bg-white opacity-0 transition-opacity duration-300 group-hover:opacity-[0.06]" />
    </button>
  )
}

/* =========================================
   LOADING SKELETON
========================================= */

function GymLoadingSkeleton() {
  return (
    <main className="min-h-screen w-full bg-[var(--surface-secondary)] text-[var(--text-primary)] transition-colors duration-300">
      <div className="mx-auto min-h-[100svh] max-w-6xl px-6 py-10 sm:py-12 md:pt-32">
        <div className="space-y-3">
          <div className="h-3 w-40 animate-pulse rounded bg-slate-200" />

          <div className="h-10 w-72 max-w-full animate-pulse rounded-lg bg-slate-200" />
        </div>

        <div className="mt-8 h-12 w-full animate-pulse rounded-xl bg-slate-200" />

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4"
            >
              <div className="aspect-[16/10] animate-pulse rounded-xl bg-slate-200" />

              <div className="mt-5 h-4 w-3/4 animate-pulse rounded bg-slate-200" />

              <div className="mt-3 h-3 w-1/2 animate-pulse rounded bg-slate-200" />

              <div className="mt-6 h-10 w-full animate-pulse rounded-xl bg-slate-200" />
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}

/* =========================================
   MAIN PAGE
========================================= */

export default function JelajahiGym() {
  const { gyms, loading, error } = useGyms()

  const location = useLocation()
  const [searchParams] = useSearchParams()

  const focusTarget = searchParams.get('focus')

  const initialSection = validFocusTargets.includes(focusTarget)
    ? focusTarget
    : null

  const [search, setSearch] = useState('')
  const [maxPrices, setMaxPrices] = useState(defaultPrices)
  const [equipment, setEquipment] = useState([])
  const [facilities, setFacilities] = useState([])
  const [sortBy, setSortBy] = useState('monthly')
  const [selectedGym, setSelectedGym] = useState(null)

  const [manualShowFilter, setManualShowFilter] = useState(false)

  const [dismissedAutoOpenKey, setDismissedAutoOpenKey] =
    useState(null)

  const [activeFilterSection, setActiveFilterSection] = useState(null)

  const [hasReachedResults, setHasReachedResults] = useState(false)
  const [hasMeasuredResults, setHasMeasuredResults] = useState(false)

  const [isDesktopViewport, setIsDesktopViewport] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 1024px)').matches,
  )

  const resultSummaryRef = useRef(null)

  const dailyActive = maxPrices.daily < limits.daily.max
  const monthlyActive = maxPrices.monthly < limits.monthly.max

  const isMobileViewport =
    typeof window !== 'undefined' &&
    window.matchMedia('(max-width: 1023px)').matches

  const shouldAutoOpenFilter =
    isMobileViewport &&
    initialSection !== null &&
    dismissedAutoOpenKey !== location.key

  const showFilter =
    manualShowFilter || shouldAutoOpenFilter

  const showFilterResultToast =
    isDesktopViewport &&
    activeFilterSection !== null &&
    hasMeasuredResults &&
    !hasReachedResults

  const openFilter = () => {
    setManualShowFilter(true)
  }

  const closeFilter = () => {
    setManualShowFilter(false)
    setDismissedAutoOpenKey(location.key)
    setActiveFilterSection(null)
  }

  /* =========================================
     DESKTOP VIEWPORT DETECTION
  ========================================= */

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)')

    const updateViewport = () => {
      setIsDesktopViewport(mediaQuery.matches)
    }

    updateViewport()

    mediaQuery.addEventListener('change', updateViewport)

    return () => {
      mediaQuery.removeEventListener('change', updateViewport)
    }
  }, [])

  const toggleEquipment = useCallback((item) => {
    setEquipment((prev) =>
      prev.includes(item)
        ? prev.filter((x) => x !== item)
        : [...prev, item],
    )
  }, [])

  const toggleFacility = useCallback((item) => {
    setFacilities((prev) =>
      prev.includes(item)
        ? prev.filter((x) => x !== item)
        : [...prev, item],
    )
  }, [])

  const setMaxPrice = useCallback((type, value) => {
    setMaxPrices((prev) => ({
      ...prev,
      [type]: value,
    }))
  }, [])

  const resetBudget = () => {
    setMaxPrices(defaultPrices)
  }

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
    equipment.length +
    facilities.length +
    (dailyActive ? 1 : 0) +
    (monthlyActive ? 1 : 0)

  const activeChips = [
    ...(dailyActive
      ? [
          {
            key: 'price-daily',
            label: `Harian ≤ ${rupiah(maxPrices.daily)}`,
            onRemove: () =>
              setMaxPrice('daily', limits.daily.max),
          },
        ]
      : []),

    ...(monthlyActive
      ? [
          {
            key: 'price-monthly',
            label: `Bulanan ≤ ${rupiah(maxPrices.monthly)}`,
            onRemove: () =>
              setMaxPrice('monthly', limits.monthly.max),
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

  const sortKey =
    sortBy === 'daily' ? 'dailyPrice' : 'monthlyPrice'

  /* =========================================
     FILTER AND SORT GYM DATA
  ========================================= */

  const results = useMemo(
    () =>
      gyms
        .filter((gym) =>
          (gym.name + ' ' + gym.area)
            .toLowerCase()
            .includes(search.toLowerCase()),
        )
        .filter(
          (gym) =>
            !dailyActive ||
            (gym.dailyPrice != null &&
              gym.dailyPrice <= maxPrices.daily),
        )
        .filter(
          (gym) =>
            !monthlyActive ||
            (gym.monthlyPrice != null &&
              gym.monthlyPrice <= maxPrices.monthly),
        )
        .filter((gym) =>
          equipment.every((item) =>
            gym.equipment.includes(item),
          ),
        )
        .filter((gym) =>
          facilities.every((item) =>
            gym.facilities.includes(item),
          ),
        )
        .sort((a, b) =>
          sortBy === 'name'
            ? a.name.localeCompare(b.name)
            : (a[sortKey] ?? Infinity) -
              (b[sortKey] ?? Infinity),
        ),
    [
      gyms,
      search,
      dailyActive,
      monthlyActive,
      maxPrices,
      equipment,
      facilities,
      sortBy,
      sortKey,
    ],
  )

  /* =========================================
     HIDE TOAST WHEN RESULTS ARE REACHED
  ========================================= */

  useLayoutEffect(() => {
    if (loading || error) return

    const summaryElement = resultSummaryRef.current

    if (!summaryElement) return

    let animationFrame = null

    const measurePosition = () => {
      if (!summaryElement.isConnected) return

      const summaryRect = summaryElement.getBoundingClientRect()

      const hasEnteredViewport =
        summaryRect.top < window.innerHeight - 250 &&
        summaryRect.bottom > 0

      setHasReachedResults(hasEnteredViewport)
      setHasMeasuredResults(true)
    }

    const updatePosition = () => {
      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame)
      }

      animationFrame = requestAnimationFrame(() => {
        animationFrame = null
        measurePosition()
      })
    }

    // Pengukuran awal sebelum browser menggambar ulang halaman.
    measurePosition()

    window.addEventListener('scroll', updatePosition, {
      passive: true,
    })

    window.addEventListener('resize', updatePosition)

    return () => {
      window.removeEventListener('scroll', updatePosition)
      window.removeEventListener('resize', updatePosition)

      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [
    loading,
    error,
    activeFilterSection,
    results.length,
  ])

  /* =========================================
     FILTER PROPS
  ========================================= */

  const filterProps = {
    limits,
    maxPrices,
    onMaxPrice: setMaxPrice,
    onClearBudget: resetBudget,

    equipment,
    onToggleEquipment: toggleEquipment,

    onRemoveEquipment: (items) =>
      setEquipment((prev) =>
        prev.filter((item) => !items.includes(item)),
      ),

    onClearEquipment: () => setEquipment([]),

    facilities,
    onToggleFacility: toggleFacility,
    onClearFacilities: () => setFacilities([]),

    resultCount: results.length,
  }

  /* =========================================
     LOADING STATE
  ========================================= */

  if (loading) {
    return <GymLoadingSkeleton />
  }

  /* =========================================
     ERROR STATE
  ========================================= */

  if (error) {
    return (
      <main className="min-h-screen w-full bg-[var(--surface-secondary)] text-[var(--text-primary)] transition-colors duration-300">
        <div className="mx-auto min-h-[calc(100vh-80px)] max-w-6xl px-6 py-12 md:pt-32">
          <p className="text-red-600">
            Gagal memuat data: {error}
          </p>
        </div>
      </main>
    )
  }

  /* =========================================
     PAGE RENDER
  ========================================= */

  return (
    <main className="min-h-screen w-full bg-[var(--surface-secondary)] text-[var(--text-primary)] transition-colors duration-300">

      <div className="mx-auto max-w-6xl px-6 py-10 sm:py-12 md:pt-32">

        {/* PAGE HEADER */}
        <div className="space-y-2">
          <Reveal delay={80}>
            <p
              className="
                text-xs font-semibold
                uppercase tracking-wide
                text-[var(--text-secondary)]
                transition-colors duration-500
              "
            >
              Temukan ruang latihanmu
            </p>
          </Reveal>

          <Reveal delay={200}>
            <h1
              className="
                mt-2 font-serif
                text-3xl sm:text-4xl
                text-[var(--text-primary)]
                transition-colors duration-500
              "
            >
              Gym di Bandar Lampung
            </h1>
          </Reveal>
        </div>

        {/* SEARCH INPUT */}
        <Reveal delay={330}>
          <div className="relative mt-6 sm:mt-8">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="
                pointer-events-none absolute left-4 top-1/2
                h-[18px] w-[18px] -translate-y-1/2
                text-[var(--text-muted)]
                transition-colors duration-300
              "
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari nama gym atau area..."
              aria-label="Cari nama gym atau area"
              className="
                w-full rounded-xl
                border border-[var(--border)]
                bg-[#E8EDF3]
                px-4 py-3.5 pl-11
                text-sm text-[#34465D]
                placeholder:text-[#8492A5]
                outline-none

                shadow-[0_2px_8px_rgba(27,41,66,0.025)]

                transition-[background-color,border-color,box-shadow,color]
                duration-300

                hover:border-[#A8B5C5]

                focus:border-[#8297B1]
                focus:ring-2
                focus:ring-[#8297B1]/15

                [html[data-theme='dark']_&]:bg-[#DCE2E9]
                [html[data-theme='dark']_&]:text-[#344255]
                [html[data-theme='dark']_&]:placeholder:text-[#78879A]
                [html[data-theme='dark']_&]:border-[#C8D1DC]
                [html[data-theme='dark']_&]:hover:border-[#AAB8C9]
                [html[data-theme='dark']_&]:focus:border-[#8297B1]
                [html[data-theme='dark']_&]:focus:ring-[#8297B1]/20
              "
            />
          </div>
        </Reveal>

        {/* DESKTOP FILTER */}
        <Reveal delay={400}>
          <div
            id="gym-filter-navigation"
            className="mt-5 hidden scroll-mt-28 lg:block"
          >
            <FilterBar
              key={focusTarget ?? 'default'}
              {...filterProps}
              initialOpen={initialSection}
              onOpenChange={setActiveFilterSection}
            />
          </div>
        </Reveal>

        {/* ACTIVE FILTERS - MOBILE */}
        <div className="lg:hidden">
          <ActiveFilters
            chips={activeChips}
            onReset={resetFilters}
          />
        </div>

        {/* RESULTS SECTION */}
        <section className="mt-7">
          <ResultsSummary
            count={results.length}
            summaryRef={resultSummaryRef}
          />

          {/* DESKTOP ACTIVE FILTERS + SORT */}
          <div className="mt-5 flex min-w-0 flex-wrap items-center justify-between gap-3">
            <div className="hidden min-w-0 flex-1 lg:block">
              <ActiveFilters
                chips={activeChips}
                onReset={resetFilters}
                compact
              />
            </div>

            {/* FILTER BUTTON + SORT */}
            <div className="flex flex-wrap items-center justify-start gap-2">
              <Reveal delay={260} className="flex">
                <div className="lg:hidden">
                  <MobileFilterButton
                    onClick={openFilter}
                    activeCount={activeCount}
                  />
                </div>
              </Reveal>

              <Reveal delay={340} className="flex">
                <SortControl
                  sortBy={sortBy}
                  onChange={setSortBy}
                />
              </Reveal>
            </div>
          </div>

          {/* GYM RESULTS */}
          {results.length > 0 ? (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {results.map((gym, index) => (
                <Reveal
                  key={gym.id}
                  delay={(index % 3) * 140}
                  className="grid reveal-card"
                >
                  <GymCard
                    gym={gym}
                    onSelect={setSelectedGym}
                  />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white/70 p-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6EAF0] text-[#526985]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>
              </div>

              <p className="mt-4 font-serif text-lg text-navy">
                Tidak ada gym yang cocok.
              </p>

              <p className="mt-1 text-sm leading-relaxed text-slate-500">
                Coba kurangi filter alat atau anggaran untuk mendapatkan lebih banyak hasil.
              </p>

              <button
                type="button"
                onClick={resetAll}
                className="mt-5 rounded-xl bg-[#1B2942] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#263B5C] hover:shadow-lg motion-reduce:translate-y-0 motion-reduce:transition-none"
              >
                Hapus semua filter
              </button>
            </div>
          )}
        </section>

        {/* MOBILE FILTER SHEET */}
        {showFilter && (
          <FilterSheet
            onClose={closeFilter}
            onReset={resetFilters}
            activeCount={activeCount}
            resultCount={results.length}
          >
            <FilterPanel
              key={focusTarget ?? 'default'}
              {...filterProps}
              initialSection={initialSection}
              onActiveSectionChange={setActiveFilterSection}
            />
          </FilterSheet>
        )}

        {/* DESKTOP FLOATING FILTER RESULT NOTIFICATION */}
        <FilterResultToast
          visible={showFilterResultToast}
          section={activeFilterSection}
          count={results.length}
        />

        {/* GYM DETAIL MODAL */}
        {selectedGym && (
          <GymModal
            gym={selectedGym}
            selectedEquipment={equipment}
            selectedFacilities={facilities}
            onClose={() => setSelectedGym(null)}
          />
        )}

      </div>
    </main>
  )
}