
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
    description:
      'Atur batas harga harian atau bulanan sesuai kebutuhan dan kemampuanmu.',
    note: 'START WITH YOUR BUDGET',
  },
  {
    number: '02',
    title: 'Pilih alat dan fasilitas',
    description:
      'Temukan tempat latihan yang menyediakan peralatan dan fasilitas yang kamu butuhkan.',
    note: 'FIND YOUR ESSENTIALS',
  },
  {
    number: '03',
    title: 'Bandingkan dan putuskan',
    description:
      'Pelajari detail setiap gym, bandingkan pilihan, lalu hubungi pengelolanya.',
    note: 'MAKE YOUR CHOICE',
  },
]

function HeroImage() {
  const [failed, setFailed] = useState(false)

  return (
    <figure className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#D7D0C1] sm:aspect-[5/4] lg:aspect-[4/5]">
        {!failed ? (
          <img
            src="/images/hero-gym1.jpeg"
            alt="Suasana ruang latihan gym di Bandar Lampung"
            loading="eager"
            fetchPriority="high"
            onError={() => setFailed(true)}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-forest via-moss to-[#B49A78]">
            <span className="font-serif text-5xl text-ivory/80">GF.</span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#19251E]/65 via-transparent to-[#19251E]/10" />

        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/30 bg-forest/35 px-3 py-2 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D8BC83]" />
          <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-white">
            Bandar Lampung, Indonesia
          </span>
        </div>

        <div className="absolute bottom-6 left-6 right-6 text-white sm:bottom-8 sm:left-8 sm:right-8">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/70">
            YOUR NEXT CHAPTER STARTS HERE
          </p>
          <p className="mt-2 max-w-sm font-serif text-2xl leading-tight sm:text-3xl">
            Find a space that moves you.
          </p>
        </div>
      </div>

      <figcaption className="mt-3 flex items-center justify-between gap-3">
        <span className="text-[10px] uppercase tracking-[0.15em] text-muted">
          Built around your fitness journey
        </span>
        <span className="font-serif text-sm italic text-clay">01 — Discover</span>
      </figcaption>
    </figure>
  )
}

function SectionEyebrow({ children }) {
  return (
    <div className="flex items-center gap-2">
      <span className="h-px w-7 bg-clay" />
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-clay">
        {children}
      </p>
    </div>
  )
}

function StatItem({ value, label, detail }) {
  return (
    <div className="flex min-h-28 flex-col justify-between py-2 sm:min-h-32">
      <p className="font-serif text-3xl tracking-tight text-forest sm:text-4xl lg:text-5xl">
        {value}
      </p>
      <div>
        <p className="text-xs font-semibold text-ink">{label}</p>
        <p className="mt-1 text-[10px] text-muted">{detail}</p>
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
          className="overflow-hidden rounded-2xl border border-line bg-ivory"
        >
          <div className="aspect-[5/4] animate-pulse bg-[#E7E1D5] motion-reduce:animate-none" />
          <div className="space-y-3 p-5">
            <div className="h-3 w-1/3 animate-pulse rounded bg-[#E7E1D5] motion-reduce:animate-none" />
            <div className="h-6 w-3/4 animate-pulse rounded bg-[#E7E1D5] motion-reduce:animate-none" />
            <div className="h-3 w-full animate-pulse rounded bg-[#E7E1D5] motion-reduce:animate-none" />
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
      .filter((price) => price != null && Number.isFinite(Number(price)))

    return [
      {
        label: 'Gym terdaftar',
        value: gyms.length.toString().padStart(2, '0'),
        detail: 'Pilihan tempat latihan',
      },
      {
        label: 'Area berbeda',
        value: new Set(gyms.map((gym) => gym.area).filter(Boolean)).size
          .toString()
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
    <div className="relative overflow-hidden bg-paper text-ink">
      {/* HERO */}
      <section className="relative mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:px-10 lg:pb-28 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <div className="relative z-10">
            <Reveal>
              <SectionEyebrow>RUANG UNTUK BERGERAK</SectionEyebrow>

              <p className="mt-7 text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
                GYM FINDER — BANDAR LAMPUNG
              </p>

              <h1 className="mt-5 max-w-2xl font-serif text-[3.25rem] font-normal leading-[1.04] tracking-[-0.045em] text-forest sm:text-6xl lg:text-[4.8rem] xl:text-[5.5rem]">
                Temukan
                <br />
                tempat untuk
                <br />
                <em className="font-normal text-clay">bertumbuh.</em>
              </h1>

              <p className="mt-7 max-w-md text-sm leading-7 text-muted sm:text-base sm:leading-8">
                Setiap perjalanan fitness dimulai dari tempat yang tepat.
                Temukan gym di Bandar Lampung sesuai kebutuhan, anggaran, dan
                ritme hidupmu.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Link
                  to="/jelajahi-gym"
                  className="group inline-flex items-center gap-7 rounded-full bg-forest px-7 py-4 text-xs font-semibold tracking-wide text-ivory transition-[background-color,transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:bg-moss hover:shadow-lg hover:shadow-forest/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-4 focus-visible:ring-offset-paper motion-reduce:transform-none motion-reduce:transition-none"
                >
                  Jelajahi Gym
                  <span className="text-base transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">
                    ↗
                  </span>
                </Link>

                <span className="text-[10px] uppercase tracking-[0.15em] text-muted">
                  Find your own rhythm
                </span>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-14 flex items-center gap-4 border-t border-line pt-5 sm:mt-16">
                <div className="flex -space-x-2">
                  {['#B9A58B', '#7C8066', '#B56D50'].map((color, index) => (
                    <span
                      key={color}
                      className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-paper font-serif text-[10px] text-white"
                      style={{ backgroundColor: color }}
                    >
                      {index + 1}
                    </span>
                  ))}
                </div>
                <p className="max-w-xs text-[11px] leading-5 text-muted">
                  Pilihan latihan yang lebih terarah, dimulai dari kebutuhanmu.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <div className="relative lg:pl-3">
              <HeroImage />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-5 -z-10 h-32 w-32 rounded-full border border-brass/40 sm:-right-7 sm:-top-8 sm:h-44 sm:w-44"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-5 -left-5 -z-10 h-24 w-24 rounded-full bg-clay/10 blur-2xl sm:-bottom-8 sm:-left-8 sm:h-36 sm:w-36"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-line pt-5 sm:mt-16">
          <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-muted">
            MOVE WITH PURPOSE
          </span>
          <span className="font-serif text-xs italic text-clay">
            Better places. Better routines.
          </span>
        </div>
      </section>

      {/* STATISTIK */}
      {stats && !loading && !error && (
        <section className="border-y border-line bg-ivory">
          <div className="mx-auto grid max-w-7xl grid-cols-3 gap-4 px-5 py-9 sm:px-8 sm:py-11 lg:px-10">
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

      {/* GYM FAVORIT */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <SectionEyebrow>THE SELECTED SPACES</SectionEyebrow>
              <h2 className="mt-5 max-w-xl font-serif text-4xl font-normal leading-tight tracking-tight text-forest sm:text-5xl">
                Tempat yang
                <br />
                <em className="text-clay">layak dijelajahi.</em>
              </h2>
            </div>

            <div className="max-w-xs">
              <p className="text-sm leading-7 text-muted">
                Kenali pilihan gym favorit dan temukan ruang yang paling sesuai
                dengan perjalanan fitness-mu.
              </p>
              <Link
                to="/jelajahi-gym"
                className="mt-4 inline-flex items-center gap-2 border-b border-clay pb-1 text-xs font-semibold text-forest transition-colors duration-300 hover:text-clay motion-reduce:transition-none"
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
            className="mt-9 rounded-2xl border border-red-200 bg-red-50 p-6 text-sm leading-7 text-red-700"
          >
            <p className="font-semibold">Data gym belum dapat dimuat.</p>
            <p className="mt-1">{error}</p>
          </div>
        ) : favorites.length === 0 ? (
          <div className="mt-9 rounded-2xl border border-dashed border-line bg-ivory px-6 py-12 text-center">
            <p className="font-serif text-xl text-forest">
              Belum ada gym favorit.
            </p>
            <p className="mt-2 text-sm text-muted">
              Pilihan gym akan muncul di sini setelah ditambahkan.
            </p>
            <Link
              to="/jelajahi-gym"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-clay"
            >
              Jelajahi semua gym <span>↗</span>
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {favorites.map((gym, index) => (
              <Reveal key={gym.id} delay={index * 110} className="grid">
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

        <div className="mt-7 flex items-center justify-between gap-4 border-t border-line pt-5">
          <p className="max-w-lg text-[10px] leading-5 text-muted">
            Harga dapat berubah. Konfirmasi biaya dan ketentuan secara langsung
            kepada pengelola gym.
          </p>
          <span className="hidden shrink-0 font-serif text-sm italic text-clay sm:block">
            Curated for your journey.
          </span>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-y border-line bg-[#EAE6DB]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
          <Reveal>
            <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <SectionEyebrow>YOUR JOURNEY STARTS HERE</SectionEyebrow>
                <h2 className="mt-5 font-serif text-4xl leading-tight tracking-tight text-forest sm:text-5xl">
                  Tiga langkah,
                  <br />
                  satu <em className="text-clay">awal baru.</em>
                </h2>
                <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
                  Tidak perlu bingung memilih. Temukan tempat latihan yang
                  cocok melalui proses pencarian yang sederhana.
                </p>
              </div>

              <ol className="divide-y divide-[#D5CEBF] border-y border-[#D5CEBF]">
                {steps.map((step, index) => (
                  <Reveal
                    as="li"
                    key={step.number}
                    delay={index * 110}
                    className="group grid gap-4 py-7 sm:grid-cols-[70px_1fr] sm:gap-5"
                  >
                    <span className="font-serif text-2xl italic text-clay/80 transition-colors duration-300 group-hover:text-clay motion-reduce:transition-none">
                      {step.number}
                    </span>

                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">
                        {step.note}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-3">
                        <h3 className="font-serif text-xl text-forest sm:text-2xl">
                          {step.title}
                        </h3>
                        <span className="text-lg text-clay transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">
                          ↗
                        </span>
                      </div>
                      <p className="mt-2 max-w-md text-sm leading-7 text-muted">
                        {step.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] bg-forest px-7 py-12 text-ivory sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full bg-moss/25 blur-3xl"
            />

            <div className="relative z-10 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <SectionEyebrow>YOUR NEXT MOVE</SectionEyebrow>
                <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-tight tracking-tight text-ivory sm:text-5xl lg:text-6xl">
                  Saatnya menemukan
                  <br />
                  ruang untuk <em className="text-[#D9B889]">bertumbuh.</em>
                </h2>
                <p className="mt-5 max-w-md text-sm leading-7 text-white/65">
                  Mulai perjalanan fitness-mu dengan menemukan gym yang tepat
                  di Bandar Lampung.
                </p>
              </div>

              <Link
                to="/jelajahi-gym"
                className="group inline-flex w-fit items-center gap-8 rounded-full bg-ivory px-7 py-4 text-xs font-semibold text-forest transition-[background-color,transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:bg-[#E7DCC9] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B889] focus-visible:ring-offset-4 focus-visible:ring-offset-forest motion-reduce:transform-none motion-reduce:transition-none"
              >
                Mulai menjelajah
                <span className="text-base transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">
                  ↗
                </span>
              </Link>
            </div>

            <div className="relative mt-12 flex items-center justify-between gap-3 border-t border-white/15 pt-5">
              <span className="text-[9px] uppercase tracking-[0.2em] text-white/50">
                GYM FINDER — BANDAR LAMPUNG
              </span>
              <span className="font-serif text-xs italic text-white/60">
                Move with purpose.
              </span>
            </div>
          </div>
        </Reveal>
      </section>

      {selectedGym && (
        <GymModal gym={selectedGym} onClose={() => setSelectedGym(null)} />
      )}
    </div>
  )
}
