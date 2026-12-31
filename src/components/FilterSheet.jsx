
import { useEffect, useRef, useState } from 'react'
import { useSheetEnter } from '../hooks/useSheetEnter'

export default function FilterSheet({
  onClose,
  onReset,
  activeCount,
  resultCount,
  children,
}) {
  const [closing, setClosing] = useState(false)
  const onCloseRef = useRef(onClose)

  const {
    entered,
    settled,
    onAnimationEnd,
  } = useSheetEnter()

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setClosing(true)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    if (!closing) return

    const timer = setTimeout(() => {
      onCloseRef.current?.()
    }, 220)

    return () => clearTimeout(timer)
  }, [closing])

  const handleSheetAnimationEnd = (event) => {
    if (event.target === event.currentTarget) {
      onAnimationEnd()
    }
  }

  return (
    <div
      className="fixed inset-0 z-[110] flex items-end justify-center lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="filter-sheet-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Tutup filter"
        onClick={() => setClosing(true)}
        className={`absolute inset-0 cursor-default bg-[#152238]/55 backdrop-blur-[2px] ${
          closing
            ? 'anim-fade-out'
            : entered
              ? 'anim-fade-in'
              : 'opacity-0'
        }`}
      />

      {/* Filter Sheet */}
      <div
        onAnimationEnd={handleSheetAnimationEnd}
        style={
          entered || closing
            ? undefined
            : { transform: 'translateY(100%)' }
        }
        className={`
          relative z-10
          flex max-h-[88dvh] w-full flex-col
          overflow-hidden
          rounded-t-[28px]
          bg-[#F7F9FC]
          shadow-[0_-12px_50px_rgba(21,34,56,0.18)]
          transition-colors duration-300
          sm:max-w-lg

          [html[data-theme='dark']_&]:bg-[#27364A]
          [html[data-theme='dark']_&]:shadow-[0_-12px_50px_rgba(0,0,0,0.25)]

          ${
            closing
              ? 'anim-sheet-out'
              : entered
                ? 'anim-sheet-in'
                : ''
          }
          ${settled && !closing ? '' : 'will-change-transform'}
        `}
      >
        {/* Header */}
        <div
          className="
            shrink-0
            rounded-t-[28px]
            border-b border-[#E6EAF0]
            bg-white
            px-5 pb-4 pt-2
            transition-colors duration-300

            [html[data-theme='dark']_&]:border-[#405168]
            [html[data-theme='dark']_&]:bg-[#2D3D52]
          "
        >
          {/* Drag handle */}
          <div
            className="
              mx-auto mb-4
              h-1 w-10
              rounded-full
              bg-slate-300

              [html[data-theme='dark']_&]:bg-[#60728A]
            "
          />

          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p
                className="
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.16em]
                  text-[#8FA6C1]

                  [html[data-theme='dark']_&]:text-[#9BAFC7]
                "
              >
                GYMFINDER · PREFERENSI
              </p>

              <h2
                id="filter-sheet-title"
                className="
                  mt-1
                  font-serif
                  text-xl
                  text-navy

                  [html[data-theme='dark']_&]:text-[#D2DCE8]
                "
              >
                Filter pencarian
              </h2>

              <p
                className="
                  mt-1
                  text-xs
                  leading-relaxed
                  text-slate-500

                  [html[data-theme='dark']_&]:text-[#A9B8CA]
                "
              >
                Sesuaikan tempat latihan dengan kebutuhanmu.
              </p>
            </div>

            {/* Close button */}
            <button
              type="button"
              onClick={() => setClosing(true)}
              aria-label="Tutup filter"
              className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-full
                border border-slate-200
                bg-white
                text-slate-500
                transition-colors duration-300
                hover:bg-slate-100
                hover:text-navy
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#8FA6C1]

                [html[data-theme='dark']_&]:border-[#46566B]
                [html[data-theme='dark']_&]:bg-[#34465D]
                [html[data-theme='dark']_&]:text-[#B2C0D1]
                [html[data-theme='dark']_&]:hover:bg-[#40536B]
                [html[data-theme='dark']_&]:hover:text-[#E0E6EE]
              "
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="m18 6-12 12M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Filter summary */}
          <div
            className="
              mt-4
              flex items-center justify-between gap-3
              rounded-xl
              bg-[#F3F6FA]
              px-3.5 py-3
              transition-colors duration-300

              [html[data-theme='dark']_&]:bg-[#34465D]
            "
          >
            <div className="min-w-0">
              <p
                className="
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-wider
                  text-slate-400

                  [html[data-theme='dark']_&]:text-[#9BAABE]
                "
              >
                Pilihan aktif
              </p>

              <p
                className="
                  mt-0.5
                  text-xs
                  font-semibold
                  text-navy

                  [html[data-theme='dark']_&]:text-[#D2DCE8]
                "
              >
                {activeCount > 0
                  ? `${activeCount} filter sedang digunakan`
                  : 'Belum ada filter dipilih'}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {activeCount > 0 && (
                <button
                  type="button"
                  onClick={onReset}
                  className="
                    rounded-lg
                    px-2 py-1.5
                    text-[11px]
                    font-semibold
                    text-sky-800
                    transition-colors
                    hover:bg-white
                    hover:text-navy

                    [html[data-theme='dark']_&]:text-[#B2C0D1]
                    [html[data-theme='dark']_&]:hover:bg-[#40536B]
                    [html[data-theme='dark']_&]:hover:text-[#E0E6EE]
                  "
                >
                  Atur ulang
                </button>
              )}

              <span className="h-1.5 w-1.5 rounded-full bg-[#8FA6C1]" />

              <span
                className="
                  text-xs
                  font-semibold
                  tabular-nums
                  text-navy

                  [html[data-theme='dark']_&]:text-[#D2DCE8]
                "
              >
                {resultCount} gym cocok
              </span>
            </div>
          </div>

          {/* Floating reset */}
          {activeCount > 0 && (
            <div className="absolute right-5 top-[calc(100%-1px)] z-20 -translate-y-full">
              <button
                type="button"
                onClick={onReset}
                className="
                  rounded-full
                  border border-slate-200
                  bg-white
                  px-3 py-1.5
                  text-[11px]
                  font-medium
                  text-slate-500
                  shadow-sm
                  transition-colors

                  hover:text-navy
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#8FA6C1]

                  [html[data-theme='dark']_&]:border-[#46566B]
                  [html[data-theme='dark']_&]:bg-[#34465D]
                  [html[data-theme='dark']_&]:text-[#B2C0D1]
                  [html[data-theme='dark']_&]:hover:bg-[#40536B]
                  [html[data-theme='dark']_&]:hover:text-[#E0E6EE]
                "
              >
                Atur ulang semua filter
              </button>
            </div>
          )}
        </div>

        {/* Scrollable filter content */}
        <div
          className="
            scroll-soft
            min-h-0 flex-1
            overflow-y-auto
            overscroll-contain
            px-4 py-3
            sm:px-5
          "
        >
          {children}
        </div>

        {/* Sticky bottom action */}
        <div
          className="
            shrink-0
            border-t border-[#E6EAF0]
            bg-white
            px-5 py-3
            pb-[max(1rem,env(safe-area-inset-bottom))]
            transition-colors duration-300

            [html[data-theme='dark']_&]:border-[#405168]
            [html[data-theme='dark']_&]:bg-[#2D3D52]
          "
        >
          <button
            type="button"
            onClick={() => setClosing(true)}
            className="
              group flex w-full
              items-center justify-center gap-2
              rounded-xl
              bg-[#1B2942]
              px-5 py-3.5
              text-sm font-semibold text-white
              shadow-[0_5px_16px_rgba(21,34,56,0.15)]
              transition-all duration-500
              ease-[cubic-bezier(0.22,1,0.36,1)]
              hover:-translate-y-0.5
              hover:bg-[#263B5C]
              hover:shadow-lg
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#8FA6C1]
              focus-visible:ring-offset-2

              [html[data-theme='dark']_&]:bg-[#7188A5]
              [html[data-theme='dark']_&]:hover:bg-[#8297B1]

              motion-reduce:translate-y-0
              motion-reduce:transition-none
            "
          >
            Tampilkan {resultCount} gym

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </button>

          <p
            className="
              mt-2
              text-center
              text-[10px]
              text-slate-400

              [html[data-theme='dark']_&]:text-[#9BAABE]
            "
          >
            Hasil pencarian diperbarui otomatis.
          </p>
        </div>
      </div>
    </div>
  )
}
