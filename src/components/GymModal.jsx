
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
      <span className="h-5 w-1 rounded-full bg-navy" />

      <h3 className="font-serif text-xl text-navy">
        {title}
      </h3>

      {count > 0 && (
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-500">
          {count}
        </span>
      )}
    </div>
  )
}

function PriceTile({ label, hint, value, unit }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4 pt-5 shadow-sm transition-colors duration-300 hover:border-[#C4D0DF] sm:p-5">
      <span className="absolute inset-x-0 top-0 h-0.5 bg-navy" />

      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
        {hint}
      </p>

      <p className="mt-2 text-sm text-slate-500">
        {label}
      </p>

      {value != null ? (
        <>
          <p className="mt-2 text-xl font-semibold text-navy sm:text-2xl">
            {rupiah(value)}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            {unit}
          </p>
        </>
      ) : (
        <p className="mt-3 text-sm text-slate-400">
          Belum tersedia
        </p>
      )}
    </div>
  )
}

function EquipChip({ label, selected }) {
  return (
    <span
      className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors duration-300 ${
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

function FacilityItem({ label, selected }) {
  return (
    <li
      className={`flex items-start gap-2.5 text-sm leading-5 transition-colors sm:items-center sm:gap-3 ${
        selected
          ? 'font-semibold text-navy'
          : 'text-slate-500'
      }`}
    >
      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
          selected
            ? 'bg-sky-50 text-sky-800'
            : 'bg-slate-100'
        }`}
      >
        {selected && <CheckIcon className="h-3 w-3" />}
      </span>

      <span className="min-w-0">
        {label}
      </span>
    </li>
  )
}

function LocationLine({ gym }) {
  const base =
    'flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-sky-800'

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

  if (!gym.mapsUrl) {
    return <p className={base}>{content}</p>
  }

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

  // Escape menutup modal.
  // Halaman belakang tidak ikut scroll.
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setClosing(true)
      }
    }

    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [])

  // Tunggu animasi keluar sebelum modal ditutup.
  useEffect(() => {
    if (!closing) return

    const timer = setTimeout(onClose, 220)

    return () => clearTimeout(timer)
  }, [closing, onClose])

  // Kelompokkan alat gym berdasarkan kategori.
  const grouped = equipmentGroups
    .map((group) => ({
      ...group,
      owned: group.items.filter((item) =>
        gym.equipment.includes(item),
      ),
    }))
    .filter((group) => group.owned.length > 0)

  const knownItems = equipmentGroups.flatMap(
    (group) => group.items,
  )

  const otherEquipment = gym.equipment.filter(
    (item) => !knownItems.includes(item),
  )

  // Tampilan cadangan jika gym belum memiliki foto.
  const noPhoto = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 right-5 select-none font-serif text-[12rem] leading-none text-white/10 sm:text-[15rem]"
      >
        {gym.name.charAt(0)}
      </span>

      <p className="absolute bottom-5 left-6 text-[11px] font-medium uppercase tracking-wider text-white/60 sm:bottom-6 sm:left-9">
        Foto segera hadir
      </p>
    </>
  )

  return (
    <div
      onClick={() => {
        if (!closing) setClosing(true)
      }}
      className={`fixed inset-0 z-[200] flex items-end justify-center transition-[backdrop-filter,background-color] duration-300 ${
        closing
          ? 'bg-navy/0 backdrop-blur-none'
          : 'bg-navy/25 backdrop-blur-[3px]'
      } sm:items-center sm:p-6`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gym-modal-title"
    >
      {/* Modal utama */}
      <div
        onClick={(event) => event.stopPropagation()}
        className={`relative flex max-h-[94dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:max-h-[90dvh] sm:rounded-2xl ${
          closing ? 'anim-pop-out' : 'anim-pop-in'
        }`}
      >
        {/* Area scroll: foto dan seluruh informasi */}
        <ScrollArea>

          {/* Foto utama */}
          <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-navy via-[#243a5e] to-[#3d5c88] sm:h-64">
            <GymPhoto
              src={gym.photoUrl}
              alt={`Foto ${gym.name}`}
              eager
              fallback={noPhoto}
            />

            {gym.photoUrl && (
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/35 via-transparent to-navy/30" />
            )}

            {/* Label foto */}
            <div className="absolute bottom-4 left-5 sm:bottom-6 sm:left-8">
              <span className="rounded-full border border-white/25 bg-navy/40 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                Gym Finder · Detail Gym
              </span>
            </div>
          </div>

          {/* Konten informasi */}
          <div className="px-5 pb-9 pt-6 sm:px-9 sm:pb-10 sm:pt-8">

            {/* Informasi gym */}
            <div className="border-b border-slate-100 pb-6">
              <LocationLine gym={gym} />

              <h2
                id="gym-modal-title"
                className="mt-3 font-serif text-3xl leading-tight text-navy sm:text-4xl"
              >
                {gym.name}
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-[15px]">
                {gym.tagline}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-lg bg-[#F1F4F8] px-3 py-2 text-xs font-medium text-slate-600">
                  {gym.equipment.length} alat latihan
                </span>

                <span className="rounded-lg bg-[#F1F4F8] px-3 py-2 text-xs font-medium text-slate-600">
                  {gym.facilities.length} fasilitas
                </span>
              </div>
            </div>

            {/* Informasi harga */}
            <section className="mt-7">
              <SectionTitle title="Informasi harga" />

              <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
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
            </section>

            {/* Alat latihan */}
            <section className="mt-10">
              <SectionTitle
                title="Alat latihan"
                count={gym.equipment.length}
              />

              {selectedEquipment.length > 0 && (
                <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                  <span className="flex h-4 w-4 items-center justify-center rounded bg-navy text-white">
                    <CheckIcon className="h-2.5 w-2.5" />
                  </span>

                  Alat sesuai pilihan filtermu
                </p>
              )}

              {gym.equipment.length === 0 ? (
                <p className="mt-4 text-sm text-slate-400">
                  Belum tersedia
                </p>
              ) : (
                <div className="mt-4 divide-y divide-slate-100 border-y border-slate-100">
                  {grouped.map((group) => (
                    <div key={group.title} className="py-4">
                      <div className="flex items-baseline gap-2">
                        <h4 className="text-sm font-semibold text-navy">
                          {group.title}
                        </h4>

                        {group.subtitle && (
                          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                            {group.subtitle}
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {group.owned.map((item) => (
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
                      <h4 className="text-sm font-semibold text-navy">
                        Lainnya
                      </h4>

                      <div className="mt-3 flex flex-wrap gap-2">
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

            {/* Fasilitas */}
            <section className="mt-10">
              <SectionTitle
                title="Fasilitas"
                count={gym.facilities.length}
              />

              {selectedFacilities.length > 0 && (
                <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-sky-50 text-sky-800">
                    <CheckIcon className="h-2.5 w-2.5" />
                  </span>

                  Fasilitas sesuai pilihan filtermu
                </p>
              )}

              {gym.facilities.length === 0 ? (
                <p className="mt-4 text-sm text-slate-400">
                  Belum tersedia
                </p>
              ) : (
                <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                  {gym.facilities.map((facility) => (
                    <FacilityItem
                      key={facility}
                      label={facility}
                      selected={selectedFacilities.includes(facility)}
                    />
                  ))}
                </ul>
              )}
            </section>

          </div>
        </ScrollArea>

        {/* Footer tetap berada di bawah */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-t border-slate-200 bg-white px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-9">
          <p className="max-w-md text-[11px] leading-5 text-slate-400 sm:text-xs">
            Harga dapat berubah. Konfirmasi langsung kepada pengelola gym.
          </p>

          <button
            type="button"
            onClick={() => setClosing(true)}
            className="shrink-0 rounded-lg bg-navy px-5 py-2.5 text-sm font-medium text-white shadow-sm transition duration-300 hover:bg-[#263B5C]"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  )
}
