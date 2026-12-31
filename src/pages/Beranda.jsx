
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import GymCard from '../components/GymCard'
import GymModal from '../components/GymModal'
import Reveal from '../components/Reveal'
import { useGyms } from '../hooks/useGyms'
import { rupiah } from '../utils/format'

const steps = [
  {
    number: '01',
    title: 'Tentukan anggaran',
    description: 'Sesuaikan pilihan gym dengan anggaran harian dan bulananmu.',
    note: 'START WITH YOUR BUDGET',
    focus: 'budget',
  },
  {
    number: '02',
    title: 'Pilih alat latihan',
    description: 'Temukan gym yang menyediakan alat latihan sesuai kebutuhanmu.',
    note: 'FIND YOUR ESSENTIALS',
    focus: 'equipment',
  },
  {
    number: '03',
    title: 'Bandingkan dan putuskan',
    description: 'Periksa fasilitas pendukung yang tersedia sebelum menentukan pilihan.',
    note: 'MAKE YOUR CHOICE',
    focus: 'facilities',
  },
]

function HeroBackground() {
  const [imageSrc, setImageSrc] = useState('/images/gym-bg.jpg')

  function handleImageError() {
    if (imageSrc === '/images/gym-bg.jpg') {
      setImageSrc('/images/hero-gym1.jpeg')
    } else {
      setImageSrc(null)
    }
  }

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-[#152238]">
      {imageSrc && (
        <img
          src={imageSrc}
          alt=""
          aria-hidden="true"
          loading="eager"
          fetchPriority="high"
          onError={handleImageError}
          className="absolute inset-0 h-full w-full object-cover object-[center_45%]"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[#152238]/95 via-[#152238]/65 to-[#152238]/30 sm:bg-gradient-to-r sm:from-[#152238]/95 sm:via-[#152238]/75 sm:to-[#152238]/35" />

      <div className="absolute inset-0 bg-[#152238]/10" />
    </div>
  )
}

function SectionEyebrow({ children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-8 bg-[var(--accent)]" />

      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
        {children}
      </p>
    </div>
  )
}

function StatItem({ value, label, detail }) {
  return (
    <div className="flex min-h-32 flex-col items-center justify-center px-2 py-4 text-center sm:min-h-36 sm:px-4">
      <span
        aria-hidden="true"
        className="mb-4 h-[3px] w-7 rounded-full bg-[var(--accent)]"
      />

      <p className="whitespace-nowrap font-serif text-[clamp(1.1rem,4.2vw,3rem)] leading-none tracking-tight text-[var(--text-primary)]">
        {value}
      </p>

      <div className="mt-3">
        <p className="text-[10px] font-semibold text-[var(--text-primary)] sm:text-xs">
          {label}
        </p>

        <p className="mt-1 text-[9px] text-[var(--text-muted)] sm:text-[10px]">
          {detail}
        </p>
      </div>
    </div>
  )
}

function FeaturedSkeleton() {
  return (
    <div className="mt-9 grid gap-6 md:grid-cols-3">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
        >
          <div className="aspect-[5/4] animate-pulse bg-[var(--surface-secondary)] motion-reduce:animate-none" />

          <div className="space-y-3 p-5">
            <div className="h-3 w-1/3 animate-pulse rounded bg-[var(--surface-secondary)] motion-reduce:animate-none" />
            <div className="h-6 w-3/4 animate-pulse rounded bg-[var(--surface-secondary)] motion-reduce:animate-none" />
            <div className="h-3 w-full animate-pulse rounded bg-[var(--surface-secondary)] motion-reduce:animate-none" />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Beranda() {
  const { gyms, loading, error } = useGyms()
  const [selectedGym, setSelectedGym] = useState(null)

  const stats = useMemo(() => {
    if (gyms.length === 0) return null

    const dailyPrices = gyms
      .map((gym) => gym.dailyPrice)
      .filter(
        (price) => price != null && Number.isFinite(Number(price))
      )

    return [
      {
        label: 'Gym terdaftar',
        value: gyms.length.toString().padStart(2, '0'),
        detail: 'Pilihan tempat latihan',
      },
      {
        label: 'Area berbeda',
        value: new Set(
          gyms.map((gym) => gym.area).filter(Boolean)
        )
          .size.toString()
          .padStart(2, '0'),
        detail: 'Di Bandar Lampung',
      },
      {
        label: 'Harian mulai',
        value: dailyPrices.length
          ? rupiah(Math.min(...dailyPrices))
          : '-',
        detail: 'Per kunjungan',
      },
    ]
  }, [gyms])

  const favorites = useMemo(
    () =>
      gyms
        .filter((gym) => gym.favoriteRank != null)
        .sort((a, b) => a.favoriteRank - b.favoriteRank)
        .slice(0, 3),
    [gyms]
  )

  return (
    <div className="relative overflow-hidden bg-[var(--page-bg)] text-[var(--text-primary)] transition-colors duration-300">

      {/* =====================================
          HERO - FULL VIEWPORT
      ====================================== */}

      <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-[#152238] text-white sm:min-h-[620px] lg:h-[100svh] lg:min-h-0">

        <HeroBackground />

        <div className="mx-auto flex w-full max-w-7xl flex-col px-5 pt-12 pb-[calc(8rem+env(safe-area-inset-bottom))] sm:px-8 sm:pt-16 sm:pb-24 lg:h-full lg:px-10 lg:pt-0 lg:pb-8">

          <div className="flex min-h-0 flex-1 flex-col justify-center pt-0 sm:pt-0 lg:pt-12">

            <p className="hero-intro mt-0 text-[10px] font-medium uppercase tracking-[0.25em] text-[#C1CCDA] sm:mt-2 lg:mt-6">
              RUANG UNTUK BERGERAK
            </p>

            <h1 className="mt-5 max-w-4xl font-serif text-[clamp(2rem,8vw,3.1rem)] font-normal leading-[1.12] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.5rem] xl:text-[5rem]">

              <span className="block overflow-hidden py-2 -my-2">
                <span className="hero-title-line hero-title-line-1">
                  Temukan gym
                </span>
              </span>

              <span className="block overflow-hidden py-2 -my-2">
                <span className="hero-title-line hero-title-line-2">
                  yang tepat untuk
                </span>
              </span>

              <span className="block overflow-hidden py-2 -my-2">
                <span className="hero-title-line hero-title-line-3 text-[#B8C7D9]">
                  perjalananmu.
                </span>
              </span>

            </h1>

            <div className="hero-description mt-7 flex max-w-xl items-stretch gap-5 sm:mt-8">
              <span
                aria-hidden="true"
                className="w-[2px] shrink-0 rounded-full bg-[#A8B1BE]/70"
              />

              <p className="text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                Setiap perjalanan fitness dimulai dari tempat yang tepat.
                Temukan gym di Bandar Lampung sesuai kebutuhan, anggaran,
                dan ritme hidupmu.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 sm:mt-9">

              <div className="hero-action-primary">
                <Link
                  to="/jelajahi-gym"
                  className="hero-cta-button group inline-flex items-center gap-8 rounded-full bg-[#F2F5F9] px-7 py-4 text-xs font-semibold tracking-wide text-[#26364B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#152238] motion-reduce:transform-none motion-reduce:transition-none"
                >
                  Jelajahi Gym

                  <span className="text-base transition-transform duration-500 ease-out group-hover:translate-x-1 motion-reduce:transition-none">
                    ↗
                  </span>
                </Link>
              </div>

              <span className="hero-action-secondary text-[10px] uppercase tracking-[0.16em] text-white/65">
                Find your own rhythm
              </span>

            </div>
          </div>

          <div className="mt-8 flex shrink-0 items-center justify-between gap-4 border-t border-white/20 pt-4 sm:mt-10 lg:mt-0">

            <div>
              <p className="hero-bottom-copy text-[9px] font-medium uppercase tracking-[0.2em] text-white/65">
                MOVE WITH PURPOSE
              </p>

              <p className="hero-bottom-subcopy mt-1 font-serif text-sm italic text-[#C4D0DF]">
                Better places. Better routines.
              </p>
            </div>

            <span className="hidden text-[10px] uppercase tracking-[0.2em] text-white/55 sm:block">
              BANDAR LAMPUNG · INDONESIA
            </span>

          </div>
        </div>
      </section>

      {/* =====================================
          STATISTICS
      ====================================== */}

      {stats && !loading && !error && (
        <section className="border-y border-[var(--border)] bg-[var(--surface-secondary)] transition-colors duration-300">
          <div className="mx-auto grid max-w-5xl grid-cols-3 divide-x divide-[var(--border)] px-4 py-8 sm:px-8 sm:py-11 lg:px-10">

            <Reveal delay={0}>
              <StatItem
                value={stats[0].value}
                label={stats[0].label}
                detail={stats[0].detail}
              />
            </Reveal>

            <Reveal delay={90}>
              <StatItem
                value={stats[1].value}
                label={stats[1].label}
                detail={stats[1].detail}
              />
            </Reveal>

            <Reveal delay={180}>
              <StatItem
                value={stats[2].value}
                label={stats[2].label}
                detail={stats[2].detail}
              />
            </Reveal>

          </div>
        </section>
      )}

      {/* =====================================
          FEATURED GYMS
      ====================================== */}

      <section className="mx-auto max-w-7xl px-5 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-24 lg:px-10 lg:pt-16 lg:pb-28">

        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

            <div>
              <SectionEyebrow>
                THE SELECTED SPACES
              </SectionEyebrow>

              <h2 className="mt-5 max-w-xl font-serif text-4xl font-normal leading-tight tracking-tight text-[var(--text-primary)] sm:text-5xl">
                Tempat yang
                <br />
                <em className="font-normal text-[var(--text-secondary)]">
                  layak dijelajahi.
                </em>
              </h2>
            </div>

            <div className="max-w-xs">
              <p className="text-sm leading-7 text-[var(--text-muted)]">
                Kenali pilihan gym favorit dan temukan ruang yang paling sesuai
                dengan perjalanan fitness-mu.
              </p>

              <Link
                to="/jelajahi-gym"
                className="mt-4 inline-flex items-center gap-2 border-b border-[var(--accent)] pb-1 text-xs font-semibold text-[var(--text-primary)] transition-colors duration-300 hover:text-[var(--accent-hover)] motion-reduce:transition-none"
              >
                Lihat semua gym <span>↗</span>
              </Link>
            </div>

          </div>
        </Reveal>

        {loading ? (
          <FeaturedSkeleton />
        ) : error ? (
          <div
            role="alert"
            className="mt-9 rounded-2xl border border-red-300/50 bg-red-50 p-6 text-sm leading-7 text-red-700 dark:border-red-400/20 dark:bg-[#3b2930] dark:text-[#e8b8bd]"
          >
            <p className="font-semibold">
              Data gym belum dapat dimuat.
            </p>

            <p className="mt-1">{error}</p>
          </div>
        ) : favorites.length === 0 ? (
          <div className="mt-9 rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface-raised)] px-6 py-12 text-center transition-colors duration-300">
            <p className="font-serif text-xl text-[var(--text-primary)]">
              Belum ada gym favorit.
            </p>

            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Pilihan gym akan muncul di sini setelah ditambahkan.
            </p>

            <Link
              to="/jelajahi-gym"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              Jelajahi semua gym <span>↗</span>
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {favorites.map((gym, index) => (
              <Reveal
                key={gym.id}
                delay={index * 140}
                className="grid reveal-card"
              >
                <GymCard
                  gym={gym}
                  rank={gym.favoriteRank}
                  actionLabel="Lihat detail"
                  onSelect={setSelectedGym}
                />
              </Reveal>
            ))}

          </div>
        )}

        <div className="mt-7 flex items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
          <p className="max-w-lg text-[10px] leading-5 text-[var(--text-muted)]">
            Harga dapat berubah. Konfirmasi biaya dan ketentuan secara langsung
            kepada pengelola gym.
          </p>

          <span className="hidden shrink-0 font-serif text-sm italic text-[var(--text-secondary)] sm:block">
            Curated for your journey.
          </span>
        </div>
      </section>

      {/* =====================================
          HOW IT WORKS
      ====================================== */}

      <section className="relative overflow-hidden border-y border-[var(--border)] bg-[var(--surface-secondary)] transition-colors duration-300">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[var(--border)]"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">

          <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 xl:gap-24">

            <Reveal>
              <div className="max-w-lg">

                <SectionEyebrow>
                  YOUR JOURNEY STARTS HERE
                </SectionEyebrow>

                <h2 className="mt-6 font-serif text-4xl leading-[1.12] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem]">
                  Tiga langkah,
                  <br />
                  satu{' '}
                  <em className="font-normal text-[var(--text-secondary)]">
                    awal baru.
                  </em>
                </h2>

                <p className="mt-6 max-w-sm text-sm leading-7 text-[var(--text-muted)] sm:text-base sm:leading-8">
                  Tidak perlu bingung memilih. Temukan tempat latihan
                  yang cocok melalui proses pencarian yang sederhana.
                </p>

                <div className="mt-9 flex items-center gap-4">

                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3].map((number) => (
                      <span
                        key={number}
                        className={`h-1.5 rounded-full ${
                          number === 1
                            ? 'w-8 bg-[var(--text-primary)]'
                            : 'w-1.5 bg-[var(--text-subtle)]'
                        }`}
                      />
                    ))}
                  </div>

                  <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    3 SIMPLE STEPS TO START
                  </span>

                </div>
              </div>
            </Reveal>

            <ol className="space-y-3 sm:space-y-4">
              {steps.map((step, index) => (
                <Reveal
                  as="li"
                  key={step.number}
                  delay={index * 110}
                >
                  <Link
                    to={`/jelajahi-gym?focus=${step.focus}`}
                    aria-label={`Buka fitur ${step.title}`}
                    className="step-card group grid grid-cols-[48px_minmax(0,1fr)_36px] items-center gap-3 rounded-2xl border p-4 no-underline sm:grid-cols-[64px_minmax(0,1fr)_42px] sm:gap-5 sm:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-secondary)]"
                  >
                  <div className="step-card-number flex h-12 w-12 items-center justify-center rounded-xl font-serif text-lg sm:h-14 sm:w-14 sm:text-xl">
                    {step.number}
                  </div>

                    <div className="min-w-0">
                      <p className="mb-1.5 text-[8px] font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)] sm:text-[9px]">
                        {step.note}
                      </p>

                      <h3 className="font-serif text-base leading-snug text-[var(--text-primary)] sm:text-xl">
                        {step.title}
                      </h3>

                      <p className="mt-1.5 text-[11px] leading-6 text-[var(--text-muted)] sm:text-sm sm:leading-7">
                        {step.description}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="step-card-arrow flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-sm text-[var(--text-secondary)] sm:h-10 sm:w-10"
                    >
                      ↗
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* =====================================
          CLOSING CTA
      ====================================== */}

      <section className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--surface-secondary)] transition-colors duration-300">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full border border-[var(--border)]"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">

          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">

              <div className="max-w-3xl">

                <SectionEyebrow>
                  YOUR NEXT MOVE
                </SectionEyebrow>

                <h2 className="mt-6 font-serif text-[2.5rem] font-normal leading-[1.15] tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl lg:text-[4.1rem]">
                  Saatnya menemukan
                  <br />
                  ruang untuk{' '}
                  <em className="font-normal text-[var(--text-secondary)]">
                    bertumbuh.
                  </em>
                </h2>

                <div className="mt-7 flex max-w-lg items-stretch gap-4">

                  <span
                    aria-hidden="true"
                    className="w-[2px] shrink-0 rounded-full bg-[var(--accent)]"
                  />

                  <p className="text-sm leading-7 text-[var(--text-muted)] sm:text-base sm:leading-8">
                    Mulai perjalanan fitness-mu dengan menemukan gym yang tepat
                    di Bandar Lampung.
                  </p>

                </div>
              </div>

              <div className="flex flex-col items-start gap-5 lg:items-end">

                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  READY TO EXPLORE?
                </p>

                <Link
                  to="/jelajahi-gym"
                  className="group inline-flex items-center gap-3 rounded-full bg-[var(--button-primary-bg)] px-8 py-4 text-sm font-semibold text-[var(--button-primary-text)] shadow-md shadow-black/10 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[var(--button-primary-hover)] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--surface-secondary)] motion-reduce:transform-none motion-reduce:transition-none"
                >
                  Mulai menjelajah
                  <span className="transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:transition-none">
                    ↗
                  </span>
                </Link>

                <span className="text-[9px] uppercase tracking-[0.16em] text-[var(--text-subtle)]">
                  Find your own rhythm
                </span>

              </div>
            </div>

            <div className="mt-14 flex flex-col justify-between gap-3 border-t border-[var(--border)] pt-5 sm:mt-16 sm:flex-row sm:items-center">

              <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-[var(--text-muted)]">
                BETTER PLACES. BETTER ROUTINES.
              </span>

              <span className="font-serif text-xs italic text-[var(--text-secondary)]">
                Your fitness journey starts here.
              </span>

            </div>
          </Reveal>

        </div>
      </section>

      {/* =====================================
          GYM DETAIL MODAL
      ====================================== */}

      {selectedGym && (
        <GymModal
          gym={selectedGym}
          onClose={() => setSelectedGym(null)}
        />
      )}

    </div>
  )
}
