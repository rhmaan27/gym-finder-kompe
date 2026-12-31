
import GymPhoto from './GymPhoto'
import { rupiah } from '../utils/format'

function PriceItem({ label, value, suffix }) {
  return (
    <div className="min-w-0 flex-1">
      <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--text-subtle)]">
        {label}
      </p>

      <p className="mt-1.5 truncate text-[15px] font-semibold tracking-tight text-[var(--text-primary)] sm:text-base">
        {value}
      </p>

      <p className="mt-0.5 text-[10px] text-[var(--text-subtle)]">
        {suffix}
      </p>
    </div>
  )
}

export default function GymCard({
  gym,
  onSelect,
  rank,
  actionLabel,
}) {
  const clickable = Boolean(onSelect)
  const equipment = gym.equipment ?? []

  return (
    <article
      onClick={
        clickable
          ? (event) => {
              event.stopPropagation()
              onSelect(gym)
            }
          : undefined
      }
      onKeyDown={
        clickable
          ? (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                onSelect(gym)
              }
            }
          : undefined
      }
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      className={`
        group relative flex h-full flex-col
        overflow-hidden rounded-2xl
        border border-[var(--border)]
        bg-[var(--surface)]
        shadow-[var(--card-shadow)]
        ${
          clickable
            ? `
            cursor-pointer
            transition-all
            duration-700
            ease-[cubic-bezier(0.22,1,0.36,1)]
            will-change-transform
            hover:-translate-y-1.5
            hover:border-[var(--accent)]
            hover:shadow-[var(--card-shadow-hover)]
            active:translate-y-0
            focus:outline-none
            focus-visible:ring-2
            focus-visible:ring-[var(--accent)]
            focus-visible:ring-offset-2
            focus-visible:ring-offset-[var(--page-bg)]
            motion-reduce:transform-none
            motion-reduce:transition-none
            `
            : ''
        }
      `}
    >
      {/* PHOTO */}
      <div className="relative h-[210px] shrink-0 overflow-hidden bg-[var(--surface-secondary)] sm:h-[220px]">
        <GymPhoto
          src={gym.photoUrl}
          alt={`Foto ${gym.name}`}
          className="
            transform-gpu
            transition-transform
            duration-[1000ms]
            ease-[cubic-bezier(0.22,1,0.36,1)]
            group-hover:scale-[1.015]
            motion-reduce:transform-none
          "
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101D31]/35 via-transparent to-transparent" />

        {/* Rank */}
        {rank && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#152238]/85 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-white shadow-sm backdrop-blur-md">
            <span className="font-serif text-sm">#{rank}</span>
            Favorit
          </span>
        )}

        {/* Location */}
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 text-[10px] font-medium tracking-wide text-white drop-shadow-md">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5"
            aria-hidden="true"
          >
            <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>

          {gym.area} · Bandar Lampung
        </span>
      </div>

      {/* CONTENT */}
      <div className="flex flex-1 flex-col p-5 sm:p-5">
        <div className="min-w-0">
          <h3 className="line-clamp-1 font-[Lora] text-[21px] font-semibold leading-snug tracking-tight text-[var(--text-primary)]">
            {gym.name}
          </h3>

          {gym.tagline && (
            <p className="mt-2 line-clamp-2 min-h-[36px] text-[12px] leading-[1.65] text-[var(--text-muted)]">
              {gym.tagline}
            </p>
          )}
        </div>

        {/* Equipment */}
        {equipment.length > 0 && (
          <div className="mt-4">
            <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--text-subtle)]">
              Peralatan tersedia
            </p>

            <div className="flex flex-wrap gap-1.5">
              {equipment.slice(0, 3).map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-[var(--border-soft)] bg-[var(--surface-secondary)] px-2.5 py-1.5 text-[10px] font-medium text-[var(--text-secondary)]"
                >
                  {item}
                </span>
              ))}

              {equipment.length > 3 && (
                <span className="rounded-md border border-[var(--border-soft)] bg-[var(--surface-raised)] px-2.5 py-1.5 text-[10px] font-medium text-[var(--text-secondary)]">
                  +{equipment.length - 3}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Price section */}
        <div className="mt-auto">
          <div className="my-5 h-px bg-[var(--border-soft)]" />

          <div className="flex items-center gap-4">
            <PriceItem
              label="Harian"
              value={
                gym.dailyPrice != null
                  ? rupiah(gym.dailyPrice)
                  : 'Belum tersedia'
              }
              suffix="Per kunjungan"
            />

            <div className="h-10 w-px shrink-0 bg-[var(--border-soft)]" />

            <PriceItem
              label="Bulanan"
              value={
                gym.monthlyPrice != null
                  ? rupiah(gym.monthlyPrice)
                  : 'Belum tersedia'
              }
              suffix="Per bulan"
            />
          </div>
        </div>

        {/* Action */}
        {actionLabel && (
          <div
            aria-hidden="true"
            className="
              mt-5 flex items-center justify-between
              border-t border-[var(--border-soft)]
              pt-4 text-xs font-semibold text-[var(--text-secondary)]
              transition-colors duration-500
              group-hover:text-[var(--text-primary)]
            "
          >
            <span>{actionLabel}</span>

            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-[var(--text-primary)] group-hover:bg-[var(--text-primary)] group-hover:text-[var(--surface)]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </span>
          </div>
        )}
      </div>
    </article>
  )
}
