import { useEffect, useRef } from 'react'

// Menggeser elemen sedikit mengikuti kursor di dalam induknya.
// Hanya aktif di perangkat dengan kursor sungguhan, dan mati bila pengguna memilih "kurangi gerakan".
// Hook hanya menulis variabel CSS (--px, --py); gerakannya dikerjakan CSS lewat transform (GPU).
export function usePointerParallax(strength = 12) {
  const ref = useRef(null)

  useEffect(() => {
    const target = ref.current
    const host = target?.parentElement
    if (!host) return

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canHover || reduceMotion) return

    let frame = 0

    const onMove = (e) => {
      if (frame) return // satu pembaruan per frame, bukan per event
      frame = requestAnimationFrame(() => {
        frame = 0
        const rect = host.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5
        target.style.setProperty('--px', `${x * strength}px`)
        target.style.setProperty('--py', `${y * strength}px`)
      })
    }

    const onLeave = () => {
      target.style.setProperty('--px', '0px')
      target.style.setProperty('--py', '0px')
    }

    host.addEventListener('pointermove', onMove, { passive: true })
    host.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
    }
  }, [strength])

  return ref
}