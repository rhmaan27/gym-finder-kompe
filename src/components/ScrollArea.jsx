
import { useCallback, useEffect, useRef } from 'react'
import Lenis from 'lenis'

export default function ScrollArea({ className = '', children }) {
  const ref = useRef(null)
  const contentRef = useRef(null)
  const barRef = useRef(null)
  const hideTimer = useRef(null)
  const frame = useRef(0)
  const lenisRef = useRef(null)

  const update = useCallback(() => {
    frame.current = 0

    const el = ref.current
    const bar = barRef.current

    if (!el || !bar) return

    const {
      scrollTop,
      scrollHeight,
      clientHeight,
      offsetTop,
    } = el

    if (scrollHeight <= clientHeight + 1) {
      bar.style.display = 'none'
      return
    }

    const pad = 8
    const track = clientHeight - pad * 2
    const height = Math.max(
      32,
      (clientHeight / scrollHeight) * track,
    )

    const ratio =
      scrollTop / (scrollHeight - clientHeight)

    bar.style.display = 'block'
    bar.style.height = `${height}px`

    bar.style.transform = `translateY(${
      offsetTop + pad + ratio * (track - height)
    }px)`
  }, [])

  const schedule = useCallback(() => {
    if (!frame.current) {
      frame.current = requestAnimationFrame(update)
    }
  }, [update])

  const onScroll = () => {
    schedule()

    const bar = barRef.current

    if (bar) {
      bar.style.opacity = '1'
    }

    clearTimeout(hideTimer.current)

    hideTimer.current = setTimeout(() => {
      if (barRef.current) {
        barRef.current.style.opacity = '0'
      }
    }, 900)
  }

  useEffect(() => {
    const el = ref.current
    const content = contentRef.current

    if (!el || !content) return

    // Lenis khusus untuk scroll di dalam GymModal.
    const lenis = new Lenis({
      wrapper: el,
      content,
      eventsTarget: el,

      autoRaf: true,
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.9,

      syncTouch: true,
      syncTouchLerp: 0.075,

      orientation: 'vertical',
      gestureOrientation: 'vertical',
      overscroll: true,
    })

    lenisRef.current = lenis

    update()

    const ro = new ResizeObserver(() => {
      lenis.resize()
      schedule()
    })

    ro.observe(el)
    ro.observe(content)

    return () => {
      ro.disconnect()
      lenis.destroy()

      if (lenisRef.current === lenis) {
        lenisRef.current = null
      }

      cancelAnimationFrame(frame.current)
      clearTimeout(hideTimer.current)
    }
  }, [update, schedule])

  return (
    <>
      <div
        ref={ref}
        onScroll={onScroll}
        className={`
          scroll-none
          min-h-0
          flex-1
          overflow-y-auto
          overscroll-contain
          ${className}
        `}
      >
        <div
          ref={contentRef}
          className="min-h-full"
        >
          {children}
        </div>
      </div>

      <div
        ref={barRef}
        aria-hidden="true"
        style={{
          display: 'none',
          opacity: 0,
        }}
        className="
          pointer-events-none
          absolute right-1 top-0
          w-1 rounded-full
          bg-slate-300
          transition-opacity duration-300
        "
      />
    </>
  )
}
