import { useEffect, useState } from 'react'
import { equipmentGroups } from '../data/gyms'
import { rupiah } from '../utils/format'
import ScrollArea from './ScrollArea'
import GymPhoto from './GymPhoto'

function CheckIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m5 12 5 5 9-10" />
    </svg>
  )
}

function SectionTitle({ title, count }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-4 w-0.5 rounded-full bg-navy" />
      <h3 className="font-serif text-lg text-navy">{title}</h3>
      {count > 0 && (
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
          {count}
        </span>
      )}
    </div>
  )
}

function PriceTile({ label, hint, value, unit }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4 pt-5 shadow-sm">
      <span className="absolute inset-x-0 top-0 h-0.5 bg-navy" />
      <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">{hint}</p>
      <p className="mt-1 text-sm text-slate-500">{label}</p>
      {value != null ? (
        <>
          <p className="mt-2 text-2xl font-semibold text-navy">{rupiah(value)}</p>
          <p className="text-xs text-slate-400">{unit}</p>
        </>
      ) : (
        <p className="mt-2 text-sm text-slate-400">Belum tersedia</p>
      )}
    </div>
  )
}

// alat yang dipilih di filter: navy gelap + centang. Lainnya: putih polos.
function EquipChip({ label, selected }) {
  return (
    <span
      className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
        selected
          ? 'border-navy bg-navy text-white shadow-sm'
          : 'border-slate-200 bg-white text-slate-600'
      }`}
    >
      {selected && <CheckIcon className="h-3 w-3" />}
      {label}
    </span>
  )
}

// fasilitas yang dipilih di filter: centang + teks gelap. lainnya: polos.
function FacilityItem({ label, selected }) {
  return (
    <li
      className={`flex items-start gap-2.5 text-sm leading-5 transition-colors sm:items-center sm:gap-3 ${
        selected ? 'font-semibold text-navy' : 'text-slate-500'
      }`}
    >
      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
          selected ? 'bg-sky-50 text-sky-800' : 'bg-slate-100'
        }`}
      >
        {selected && <CheckIcon className="h-3 w-3" />}
      </span>
      <span className="min-w-0">{label}</span>
    </li>
  )
}

// lokasi: kalau gym punya link Google Maps, bisa diklik dan dibuka di tab baru
function LocationLine({ gym }) {
  const base = 'flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-sky-800'
  const content = (
    <>
      <svg
        className="h-3.5 w-3.5 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
      <span>{gym.area} · Bandar Lampung</span>
    </>
  )

  if (!gym.mapsUrl) return <p className={base}>{content}</p>

  return (
    <a
      href={gym.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Buka lokasi ${gym.name} di Google Maps (tab baru)`}
      className={`${base} w-fit underline-offset-4 transition hover:text-navy hover:underline`}
    >
      {content}
      <span aria-hidden="true">↗</span>
    </a>
  )
}

export default function GymModal({
  gym,
  selectedEquipment = [],
  selectedFacilities = [],
  onClose,
}) {
  const [closing, setClosing] = useState(false)

  // Esc menutup, halaman belakang tidak ikut scroll
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setClosing(true)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [])

  // tunggu animasi keluar selesai, baru benar-benar tutup
  useEffect(() => {
    if (!closing) return
    const timer = setTimeout(onClose, 220)
    return () => clearTimeout(timer)
  }, [closing, onClose])

  // kelompokkan alat gym per kategori
  const grouped = equipmentGroups
    .map((g) => ({ ...g, owned: g.items.filter((i) => gym.equipment.includes(i)) }))
    .filter((g) => g.owned.length > 0)
  const knownItems = equipmentGroups.flatMap((g) => g.items)
  const otherEquipment = gym.equipment.filter((i) => !knownItems.includes(i))

  // tampilan cadangan kalau gym belum punya foto
  const noPhoto = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 right-2 select-none font-serif text-[9rem] leading-none text-white/10"
      >
        {gym.name.charAt(0)}
      </span>
      <p className="absolute bottom-3 left-5 text-[11px] font-medium uppercase tracking-wider text-white/60 sm:bottom-4 sm:left-8">
        Foto segera hadir
      </p>
    </>
  )
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gym-modal-title"
    >
      {/* latar belakang */}
      <div
        onClick={() => setClosing(true)}
        className={`absolute inset-0 bg-navy/50 ${closing ? 'anim-fade-out' : 'anim-fade-in'}`}
      />

      {/* kartu (desktop) / lembar bawah (mobile) */}
      <div
        className={`relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:max-h-[90dvh] sm:rounded-2xl ${closing ? 'anim-pop-out' : 'anim-pop-in'}`}
      >
        {/* Banner: tetap di atas, di luar area scroll */}
        <div className="relative h-28 shrink-0 overflow-hidden bg-gradient-to-br from-navy via-[#243a5e] to-[#3d5c88] sm:h-40">
          <GymPhoto src={gym.photoUrl} alt={`Foto ${gym.name}`} eager fallback={noPhoto} />
          {gym.photoUrl && (
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/30 via-transparent to-navy/20" />
          )}
          <div className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-white/60 sm:hidden" />

          <button
            onClick={() => setClosing(true)}
            aria-label="Tutup"
            className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-sm transition hover:bg-white hover:text-navy sm:right-4 sm:top-4"
          >
            ✕
          </button>
        </div>

        {/* hanya bagian ini yang di-scroll */}
        <ScrollArea>
          <div className="px-5 pb-8 pt-6 sm:px-8">
            {/* header */}
            <LocationLine gym={gym} />
            <h2 id="gym-modal-title" className="mt-2 font-serif text-3xl text-navy sm:text-4xl">
              {gym.name}
            </h2>
            <p className="mt-2 text-sm text-slate-500">{gym.tagline}</p>
            <p className="mt-3 text-xs font-medium text-slate-400">
              {gym.equipment.length} alat · {gym.facilities.length} fasilitas
            </p>

            {/* harga */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
              <PriceTile
                hint="Harian"
                label="Kunjungan harian"
                value={gym.dailyPrice}
                unit="/ kunjungan"
              />
              <PriceTile
                hint="Bulanan"
                label="Keanggotaan"
                value={gym.monthlyPrice}
                unit="/ bulan"
              />
            </div>

            {/* alat latihan, dikelompokkan */}
            <section className="mt-9">
              <SectionTitle title="Alat latihan" count={gym.equipment.length} />

              {selectedEquipment.length > 0 && (
                <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                  <span className="flex h-4 w-4 items-center justify-center rounded bg-navy text-white">
                    <CheckIcon className="h-2.5 w-2.5" />
                  </span>
                  Alat sesuai pilihan filtermu
                </p>
              )}

              {gym.equipment.length === 0 ? (
                <p className="mt-4 text-sm text-slate-400">Belum tersedia</p>
              ) : (
                <div className="mt-4 divide-y divide-slate-100 border-y border-slate-100">
                  {grouped.map((g) => (
                    <div key={g.title} className="py-4">
                      <div className="flex items-baseline gap-2">
                        <h4 className="text-sm font-semibold text-navy">{g.title}</h4>
                        {g.subtitle && (
                          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                            {g.subtitle}
                          </span>
                        )}
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {g.owned.map((item) => (
                          <EquipChip
                            key={item}
                            label={item}
                            selected={selectedEquipment.includes(item)}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                  {otherEquipment.length > 0 && (
                    <div className="py-4">
                      <h4 className="text-sm font-semibold text-navy">Lainnya</h4>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {otherEquipment.map((item) => (
                          <EquipChip
                            key={item}
                            label={item}
                            selected={selectedEquipment.includes(item)}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* fasilitas */}
            <section className="mt-9">
              <SectionTitle title="Fasilitas" count={gym.facilities.length} />

              {selectedFacilities.length > 0 && (
                <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-sky-50 text-sky-800">
                    <CheckIcon className="h-2.5 w-2.5" />
                  </span>
                  Fasilitas sesuai pilihan filtermu
                </p>
              )}

              {gym.facilities.length === 0 ? (
                <p className="mt-4 text-sm text-slate-400">Belum tersedia</p>
              ) : (
                <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:gap-x-6">
                  {gym.facilities.map((f) => (
                    <FacilityItem
                      key={f}
                      label={f}
                      selected={selectedFacilities.includes(f)}
                    />
                  ))}
                </ul>
              )}
            </section>
          </div>
        </ScrollArea>

        {/* footer tetap di bawah */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-t border-slate-200 bg-white px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8">
          <p className="text-xs text-slate-400">
            Harga dapat berubah. Konfirmasi langsung kepada pengelola gym.
          </p>
          <button
            onClick={() => setClosing(true)}
            className="shrink-0 rounded-lg bg-navy px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  )
}