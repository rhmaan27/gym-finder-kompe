
import './FilterResultToast.css'

const sectionLabels = {
  budget: 'Anggaran',
  equipment: 'Alat latihan',
  facilities: 'Fasilitas',
}

export default function FilterResultToast({
  visible,
  section,
  count,
}) {
  const sectionLabel = sectionLabels[section] || 'Pencarian gym'

  return (
    <div
      aria-hidden={!visible}
      className={`
        pointer-events-none fixed right-4 z-[120]
        bottom-[calc(7.5rem+env(safe-area-inset-bottom))]
        w-[190px]
        md:bottom-auto md:right-6 md:top-[42%]
        md:w-[210px]
        transition-[opacity,translate]
        duration-500
        ease-[cubic-bezier(0.22,1,0.36,1)]
        ${
          visible
            ? 'translate-y-0 opacity-100'
            : '-translate-y-3 opacity-0'
        }
        motion-reduce:translate-y-0
        motion-reduce:transition-none
      `}
    >
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="
          relative overflow-hidden rounded-2xl
          border border-[#DCE1E8]/90
          bg-white/90 p-3.5
          shadow-[0_8px_28px_rgba(27,41,66,0.10)]
          backdrop-blur-md
        "
      >
        {/* Subtle background accent */}
        <div
          aria-hidden="true"
          className="
            absolute -right-8 -top-8
            h-20 w-20 rounded-full
            bg-[#8FA6C1]/10 blur-2xl
          "
        />

        {/* Notification heading */}
        <div className="relative flex items-center gap-2">
          <span
            className="
              flex h-7 w-7 shrink-0 items-center justify-center
              rounded-lg border border-[#E1E7EF]
              bg-[#EDF1F6] text-[#354B68]
            "
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M4 7h16" />
              <path d="M7 12h10" />
              <path d="M10 17h4" />
            </svg>
          </span>

          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#8490A0]">
              Filter aktif
            </p>

            <p className="truncate text-xs font-semibold text-[#26364D]">
              {sectionLabel}
            </p>
          </div>

          <span
            className="
              ml-auto h-1.5 w-1.5 shrink-0
              rounded-full bg-[#789B8A]
            "
            aria-hidden="true"
          />
        </div>

        {/* Result information */}
        <div
          className="
            relative mt-3 flex items-end justify-between
            border-t border-[#E8EBF0] pt-3
          "
        >
          <div>
            <p className="text-[9px] font-medium uppercase tracking-wider text-[#8490A0]">
              Hasil yang cocok
            </p>

            <div className="mt-1 flex items-baseline gap-1.5">
              <span
                key={`${section}-${count}`}
                className="
                  filter-toast-number
                  text-[27px] font-semibold leading-none
                  tracking-tight text-[#26364D] tabular-nums
                "
              >
                {count}
              </span>

              <span className="text-xs font-medium text-[#68778B]">
                gym
              </span>
            </div>
          </div>

          <span className="pb-0.5 text-[9px] text-[#9AA4B1]">
            Diperbarui
          </span>
        </div>
      </div>
    </div>
  )
}
