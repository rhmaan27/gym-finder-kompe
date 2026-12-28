import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import GymCard from '../components/GymCard'
import GymModal from '../components/GymModal'
import HeroLine from '../components/HeroLine'
import PulseMark from '../components/PulseMark'
import Reveal from '../components/Reveal'
import { useGyms } from '../hooks/useGyms'
import { rupiah } from '../utils/format'

// langkah memakai situs; isinya mengikuti fitur yang ada di halaman Jelajahi Gym
const steps = [
  { title: 'Tentukan anggaran', text: 'Atur batas harga harian atau bulanan sesuai kemampuanmu.' },
  { title: 'Pilih alat dan fasilitas', text: 'Centang alat yang kamu butuhkan, daftar gym langsung menyesuaikan.' },
  { title: 'Bandingkan dan putuskan', text: 'Buka detail tiap gym, lalu konfirmasi langsung ke pengelola.' },
]

function HeroImage() {
  const [failed, setFailed] = useState(false)

  return (
    <figure>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-navy via-[#243a5e] to-[#3d5c88] shadow-sm md:aspect-auto md:h-96">
        {!failed && (
          <img
            src="/images/hero-gym1.jpeg"
            alt="Suasana ruang gym yang bersih dan terang"
            loading="eager"
            onError={() => setFailed(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        {/* lapisan tipis supaya foto terasa menyatu dengan warna navy */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent" />
      </div>
      <figcaption className="mt-3 text-xs text-slate-400">
        Untuk pemula, dan setiap langkah berikutnya.
      </figcaption>
    </figure>
  )
}

export default function Beranda() {
  const { gyms, loading, error } = useGyms()
  const [selectedGym, setSelectedGym] = useState(null)

  // angka ringkasan dihitung dari data, jadi ikut benar saat data gym bertambah
  const stats = useMemo(() => {
    if (gyms.length === 0) return null
    const dailyPrices = gyms.map((g) => g.dailyPrice).filter((price) => price != null)
    return [
      { label: 'Gym terdaftar', value: gyms.length },
      { label: 'Area berbeda', value: new Set(gyms.map((g) => g.area)).size },
      { label: 'Harian mulai dari', value: dailyPrices.length ? rupiah(Math.min(...dailyPrices)) : '-' },
    ]
  }, [gyms])

  const favorites = gyms
    .filter((g) => g.favoriteRank != null)
    .sort((a, b) => a.favoriteRank - b.favoriteRank)
    .slice(0, 3)

  return (
    <div className="mx-auto max-w-6xl px-6">
      {/* hero */}
      <section className="relative isolate grid items-center gap-8 pb-4 pt-10 md:grid-cols-2 md:gap-10 md:pb-16 md:pt-16">
        <HeroLine />
        {/* kolom teks: panel latar (-z-20) di bawah garis (-z-10), teks di atas keduanya */}
        <div className="relative p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="anim-fade-in pointer-events-none absolute inset-0 -z-20 rounded-2xl bg-cream/85 shadow-sm ring-1 ring-slate-200/70 backdrop-blur-sm"
          />
          <Reveal>
            {/* pengganti HeroLine di layar kecil */}
            <PulseMark />
            <p className="text-xs font-medium uppercase tracking-wide text-sky-800">
              Ruang yang tepat, langkah yang baik
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-tight text-navy sm:text-5xl">
              Awal yang baik untuk lebih bergerak.
            </h1>
            <p className="mt-6 max-w-md text-slate-500">
              Temukan gym di Bandar Lampung yang sesuai dengan kebutuhan, anggaran, dan ritme harianmu.
            </p>
            <Link
              to="/jelajahi-gym"
              className="mt-8 inline-block rounded-md bg-navy px-6 py-3 text-sm font-medium text-white hover:opacity-90"
            >
              Jelajahi Gym ↗
            </Link>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <HeroImage />
        </Reveal>
      </section>

      {/* ringkasan angka */}
      {stats && (
        <Reveal className="mt-8">
          <div className="grid grid-cols-3 divide-x divide-slate-200 rounded-2xl bg-white/80 py-5 text-center shadow-sm ring-1 ring-slate-200/70 backdrop-blur-sm">
            {stats.map((stat) => (
              <div key={stat.label} className="px-2">
                <p className="font-serif text-xl text-navy sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-[11px] text-slate-500 sm:text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      )}

      {/* top 3 gym favorit */}
      <section className="py-12">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-wide text-sky-800">Pilihan kami</p>
          <h2 className="mt-2 font-serif text-3xl text-navy">Top 3 gym favorit</h2>
          <p className="mt-2 text-sm text-slate-500">
            Bandingkan tempat latihan, bukan sekadar harganya.
          </p>
        </Reveal>

        {loading ? (
          <p className="mt-8 text-slate-500">Memuat data gym...</p>
        ) : error ? (
          <p className="mt-8 text-red-600">Gagal memuat data: {error}</p>
        ) : favorites.length === 0 ? (
          <p className="mt-8 text-slate-500">Belum ada gym favorit yang dipilih.</p>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {favorites.map((gym, index) => (
              <Reveal key={gym.id} delay={index * 100} className="grid">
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

        <p className="mt-6 text-xs text-slate-400">
          Harga dapat berubah. Konfirmasi biaya dan ketentuan langsung kepada pengelola gym.
        </p>
      </section>

      {/* cara memakai */}
      <section className="">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-wide text-sky-800">Cara memakai</p>
          <h2 className="mt-2 font-serif text-3xl text-navy">Tiga langkah menemukan gym</h2>
        </Reveal>

        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 100} className="grid">
              <div className="relative overflow-hidden rounded-xl bg-white/85 p-6 pt-7 shadow-sm ring-1 ring-slate-200/70">
                <span className="absolute inset-x-0 top-0 h-0.5 bg-navy" />
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy font-serif text-sm text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 font-serif text-xl text-navy">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* ajakan di akhir halaman */}
      <section className="pb-16 pt-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-[#243a5e] to-[#3d5c88] px-6 py-12 text-center text-white sm:px-12 sm:py-14">
            <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/5" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-white/5" />
            <h2 className="relative font-serif text-3xl sm:text-4xl">Siap mulai bergerak?</h2>
            <p className="relative mx-auto mt-3 max-w-md text-sm text-slate-300">
              Bandingkan gym di Bandar Lampung berdasarkan anggaran, alat, dan fasilitas.
            </p>
            <Link
              to="/jelajahi-gym"
              className="relative mt-7 inline-block rounded-md bg-white px-6 py-3 text-sm font-medium text-navy transition hover:bg-cream"
            >
              Jelajahi Gym ↗
            </Link>
          </div>
        </Reveal>
      </section>

      {selectedGym && (
        <GymModal gym={selectedGym} onClose={() => setSelectedGym(null)} />
      )}
    </div>
  )
}