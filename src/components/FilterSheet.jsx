import { useEffect, useState } from 'react'
import { useSheetEnter } from '../hooks/useSheetEnter'

export default function FilterSheet({ onClose, onReset, activeCount, resultCount, children }) {
  const [closing, setClosing] = useState(false)
  const { entered, settled, onAnimationEnd } = useSheetEnter()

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

  useEffect(() => {
    if (!closing) return
    const timer = setTimeout(onClose, 220)
    return () => clearTimeout(timer)
  }, [closing, onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Filter pencarian"
    >
      <div
        onClick={() => setClosing(true)}
        className={`absolute inset-0 bg-navy/50 ${
          closing ? 'anim-fade-out' : entered ? 'anim-fade-in' : 'opacity-0'
        }`}
      />

      <div
        onAnimationEnd={onAnimationEnd}
        // sebelum animasi mulai, lembar menunggu di bawah layar (sudah di-layout dan di-raster)
        style={entered || closing ? undefined : { transform: 'translateY(100%)' }}
        className={`relative flex max-h-[88dvh] w-full flex-col rounded-t-3xl bg-white shadow-2xl sm:max-w-lg ${
          closing ? 'anim-sheet-out' : entered ? 'anim-sheet-in' : ''
        } ${settled && !closing ? '' : 'will-change-transform'}`}
      >
        <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-slate-300" />

        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 pb-4 pt-3">
          <div>
            <h2 className="font-serif text-xl text-navy">Filter pencarian</h2>
            <p className="mt-0.5 text-xs text-slate-500">Sesuaikan dengan kebutuhan latihanmu.</p>
          </div>
          <div className="flex items-center gap-3">
            {activeCount > 0 && (
              <button
                onClick={onReset}
                className="text-xs text-slate-500 underline-offset-2 transition hover:text-navy hover:underline"
              >
                Atur ulang
              </button>
            )}
            <button
              onClick={() => setClosing(true)}
              aria-label="Tutup"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:text-navy"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="scroll-soft overflow-y-auto overscroll-contain px-5 pb-5">{children}</div>

        <div className="border-t border-slate-200 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button
            onClick={() => setClosing(true)}
            className="w-full rounded-lg bg-navy py-3 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
          >
            Lihat {resultCount} gym
          </button>
        </div>
      </div>
    </div>
  )
}