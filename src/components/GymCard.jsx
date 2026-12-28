import GymPhoto from './GymPhoto'
import { rupiah } from '../utils/format'

export default function GymCard({ gym, onSelect, rank, actionLabel }) {
  const clickable = Boolean(onSelect)

  return (
    <article
      onClick={clickable ? () => onSelect(gym) : undefined}
      onKeyDown={
        clickable
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelect(gym)
              }
            }
          : undefined
      }
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      className={`group overflow-hidden rounded-xl border border-navy/25 bg-white shadow-[0_2px_8px_-2px_rgba(27,43,69,0.08),0_10px_28px_-10px_rgba(27,43,69,0.14)] ${
        clickable
          ? 'cursor-pointer transition duration-300 ease-out hover:-translate-y-1 hover:border-navy/45 hover:shadow-[0_4px_12px_-2px_rgba(27,43,69,0.10),0_18px_40px_-12px_rgba(27,43,69,0.26)] focus:outline-none focus-visible:ring-2 focus-visible:ring-navy'
          : ''
      }`}
    >
      <div className="relative h-44 overflow-hidden bg-slate-200">
        <GymPhoto
          src={gym.photoUrl}
          alt={`Foto ${gym.name}`}
          className="transition-transform duration-500 group-hover:scale-105"
        />
        {rank && (
          <span className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full bg-navy px-3 py-1 text-xs font-medium text-white shadow-sm">
            <span className="font-serif text-sm">#{rank}</span>
            Favorit
          </span>
        )}
      </div>
      <div className="p-5">
        <p className="text-xs text-sky-800">{gym.area} · Bandar Lampung</p>
        <h3 className="mt-2 font-serif text-2xl text-navy">{gym.name}</h3>
        <p className="mt-2 text-sm text-slate-500">{gym.tagline}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          {gym.equipment.slice(0, 3).map((alat) => (
            <span key={alat} className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-600">
              {alat}
            </span>
          ))}
        </div>

        <div className="mt-5 flex justify-between border-t border-slate-200 pt-4">
          <div>
            <p className="text-xs text-slate-500">Kunjungan harian</p>
            <p className="font-semibold text-navy">
              {gym.dailyPrice != null ? rupiah(gym.dailyPrice) : 'Belum tersedia'}
            </p>
            <p className="text-xs text-slate-400">/ kunjungan</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">Keanggotaan</p>
            <p className="font-semibold text-navy">
              {gym.monthlyPrice != null ? rupiah(gym.monthlyPrice) : 'Belum tersedia'}
            </p>
            <p className="text-xs text-slate-400">/ bulan</p>
          </div>
        </div>

        {actionLabel && (
          <span
            aria-hidden="true"
            className="mt-5 flex items-center justify-center gap-2 rounded-lg border border-navy py-2.5 text-sm font-medium text-navy transition-colors duration-200 group-hover:bg-navy group-hover:text-white"
          >
            {actionLabel} <span>↗</span>
          </span>
        )}
      </div>
    </article>
  )
}