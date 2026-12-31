
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function FooterOrnament({ side = 'left' }) {
  const isLeft = side === 'left'

  return (
    <svg
      viewBox="0 0 320 260"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${
        isLeft ? 'left-0' : 'right-0'
      } top-0 h-full w-1/2 max-w-[320px] opacity-[0.13] ${
        isLeft ? '' : '-scale-x-100'
      }`}
    >
      <path
        d="M-40 230C40 210 65 165 75 110C85 55 120 20 180 5"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M-30 255C55 230 95 190 110 130C125 70 160 35 225 15"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M0 185C55 175 90 145 105 95C120 50 155 25 195 15"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M40 260C100 220 130 175 145 125C160 75 195 45 250 35"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="75" cy="110" r="3" fill="currentColor" />
      <circle cx="110" cy="130" r="3" fill="currentColor" />
      <circle cx="145" cy="125" r="3" fill="currentColor" />
    </svg>
  )
}

function FooterOrnaments() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden text-white">
      {/* DESKTOP ORNAMENT */}
      <div className="hidden md:block">
        <FooterOrnament side="left" />
        <FooterOrnament side="right" />

        <div className="absolute -right-24 -top-32 h-72 w-72 rounded-full border border-white/[0.07]" />
        <div className="absolute -right-16 -top-24 h-56 w-56 rounded-full border border-white/[0.07]" />
        <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full border border-white/[0.06]" />
      </div>

      {/* MOBILE ORNAMENT */}
      <div className="absolute inset-0 md:hidden">
        <svg
          viewBox="0 0 390 260"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
          className="absolute right-0 top-0 h-full w-full"
        >
          <g stroke="currentColor" strokeWidth="1" opacity="0.13">
            <path d="M-70 235C-5 220 30 180 45 130C60 80 100 45 155 25" />
            <path d="M-55 250C10 235 45 195 60 145C75 95 115 60 170 40" />
            <path d="M-40 265C25 250 60 210 75 160C90 110 130 75 185 55" />
            <path d="M-25 280C40 265 75 225 90 175C105 125 145 90 200 70" />
          </g>

          <g stroke="currentColor" strokeWidth="1" opacity="0.12">
            <path d="M250 -65C225 -5 245 40 285 65C325 90 355 125 370 175" />
            <path d="M270 -65C245 -5 265 40 305 65C345 90 375 125 390 175" />
            <path d="M290 -65C265 -5 285 40 325 65C365 90 395 125 410 175" />
          </g>

          <g stroke="currentColor" strokeWidth="1" opacity="0.09">
            <circle cx="330" cy="35" r="45" />
            <circle cx="330" cy="35" r="62" />
            <circle cx="330" cy="35" r="79" />
          </g>

          <g fill="currentColor" opacity="0.2">
            <circle cx="45" cy="130" r="2.5" />
            <circle cx="285" cy="65" r="2.5" />
            <circle cx="155" cy="25" r="2" />
          </g>

          <g stroke="currentColor" strokeWidth="1" opacity="0.12">
            <path d="M255 285C275 235 315 205 365 195C405 187 435 160 450 125" />
            <path d="M270 295C290 245 330 215 380 205C420 197 450 170 465 135" />
            <path d="M285 305C305 255 345 225 395 215C435 207 465 180 480 145" />
          </g>

          <g stroke="currentColor" strokeWidth="1" opacity="0.09">
            <circle cx="365" cy="215" r="30" />
            <circle cx="365" cy="215" r="43" />
          </g>

          <g fill="currentColor" opacity="0.18">
            <circle cx="365" cy="195" r="2.5" />
            <circle cx="315" cy="205" r="2" />
          </g>
        </svg>
      </div>
    </div>
  )
}

function FooterDivider() {
  return (
    <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
  )
}

function Footer() {
  const footerRef = useRef(null)
  const location = useLocation()

  const [visibleRouteKey, setVisibleRouteKey] = useState(null)

  const visible = visibleRouteKey === location.key

  useEffect(() => {
    const footer = footerRef.current

    if (!footer) return

    let animationFrame = null
    let hasUserScrolled = false
    let revealed = false

    const checkFooter = () => {
      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame)
      }

      animationFrame = requestAnimationFrame(() => {
        animationFrame = null

        if (!hasUserScrolled || revealed || !footer.isConnected) {
          return
        }

        const rect = footer.getBoundingClientRect()
        const triggerLine = window.innerHeight - 30

        if (rect.top < triggerLine && rect.bottom > 0) {
          revealed = true
          setVisibleRouteKey(location.key)

          window.removeEventListener('scroll', handleScroll)
          window.removeEventListener('resize', checkFooter)
        }
      })
    }

    const handleScroll = () => {
      hasUserScrolled = true
      checkFooter()
    }

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    window.addEventListener('resize', checkFooter)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', checkFooter)

      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [location.key])

  const revealStyle = (delay = 0) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(16px)',
    transition: [
      `opacity 800ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
      `transform 800ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
    ].join(', '),
  })

  return (
<footer
  ref={footerRef}
  className="
    relative isolate min-h-[180px] overflow-hidden
    bg-gradient-to-br from-[#1B2942] via-[#17253D] to-[#111D32]
    text-white sm:min-h-[190px]
  "
>
  {/* Background dark theme dengan animasi crossfade */}
  <div
    aria-hidden="true"
    className="
      pointer-events-none absolute inset-0 -z-10
      bg-[#344255]
      opacity-0
      transition-opacity duration-700
      ease-[cubic-bezier(0.22,1,0.36,1)]
      [html[data-theme='dark']_&]:opacity-100
      motion-reduce:transition-none
    "
  />

  <FooterOrnaments />

  {/* Seluruh konten footer tetap seperti sebelumnya */}

      <div className="relative z-10 mx-auto max-w-6xl px-5 py-6 sm:px-6 sm:py-9">
        <div className="grid gap-6 md:grid-cols-[1.3fr_0.7fr] md:items-start">
          <div style={revealStyle(0)}>
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 transition-opacity duration-300 hover:opacity-80"
              aria-label="Gym Finder - Beranda"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.08]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path
                    d="M4 9V15M8 6V18M16 6V18M20 9V15M8 12H16M4 12H2M22 12H20"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              <span className="text-lg font-semibold tracking-tight">
                Gym<span className="text-[#A8BBD3]">Finder</span>
              </span>
            </Link>

            <p className="mt-2 max-w-md text-sm leading-6 text-slate-300">
              Temukan tempat gym yang sesuai dengan kebutuhan dan tujuan
              latihanmu. Jelajahi berbagai pilihan gym di Bandar Lampung
              dengan lebih mudah.
            </p>
          </div>

          <div
            className="grid grid-cols-2 gap-8 md:justify-self-end"
            style={revealStyle(120)}
          >
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                Navigasi
              </h3>

              <ul className="mt-2 space-y-2 text-sm text-slate-300">
                <li>
                  <Link
                    to="/"
                    className="transition-colors duration-300 hover:text-white"
                  >
                    Beranda
                  </Link>
                </li>
                <li>
                  <Link
                    to="/jelajahi-gym"
                    className="transition-colors duration-300 hover:text-white"
                  >
                    Jelajahi Gym
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                Lokasi
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                Bandar Lampung,
                <br />
                Lampung, Indonesia.
              </p>
            </div>
          </div>
        </div>

        <div className="my-4 sm:my-5" style={revealStyle(220)}>
          <FooterDivider />
        </div>

        <div
          className="flex flex-col gap-3 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between"
          style={revealStyle(300)}
        >
          <p>© 2026 Gym Finder Bandar Lampung.</p>

          <p className="text-slate-500">
            Find your place. Build your strength.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
