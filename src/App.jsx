
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

import {
  Routes,
  Route,
  useLocation,
} from 'react-router-dom'

import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PageBackground from './components/PageBackground'
import Beranda from './pages/Beranda'
import JelajahiGym from './pages/JelajahiGym'

function BackToTop({
  lenisRef,
  buttonRef,
  visible,
  overFooter,
}) {
  const handleBackToTop = () => {
    const lenis = lenisRef.current

    if (lenis) {
      lenis.scrollTo(0, {
        duration: 1.2,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      })
    } else {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth',
      })
    }
  }

  const buttonTheme = overFooter
    ? `
      border-[#1B2942]/10
      bg-[#E6EAF0] text-[#1B2942]
      shadow-lg shadow-black/10
      hover:bg-white
      hover:shadow-lg hover:shadow-black/10
    `
    : `
      border-white/15
      bg-[#1B2942] text-white
      shadow-lg shadow-[#152238]/20
      hover:bg-[#263B5C]
      hover:shadow-lg hover:shadow-[#152238]/15
    `

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleBackToTop}
      aria-label="Kembali ke atas"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`
        fixed bottom-28 right-5 z-[60]
        flex h-12 w-12 items-center justify-center
        rounded-full border
        ${buttonTheme}
        transition-all
        duration-500
        ease-[cubic-bezier(0.22,1,0.36,1)]
        hover:-translate-y-0.5
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[#8FA6C1]
        focus-visible:ring-offset-2
        md:bottom-8 md:right-8
        ${
          visible
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-3 opacity-0 pointer-events-none'
        }
        motion-reduce:translate-y-0
        motion-reduce:transition-none
      `}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  )
}

export default function App() {
  const location = useLocation()

  const lenisRef = useRef(null)
  const buttonRef = useRef(null)

  const [showBackToTop, setShowBackToTop] = useState(false)
  const [isOverFooter, setIsOverFooter] = useState(false)
  const [isFooterVisible, setIsFooterVisible] = useState(false)

  // Inisialisasi Lenis satu kali.
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      syncTouch: true,
      syncTouchLerp: 0.075,
      allowNestedScroll: true,
      anchors: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    })

    lenisRef.current = lenis

    const footer = document.querySelector('footer')
    const button = buttonRef.current

    const updateScrollState = ({ scroll }) => {
      setShowBackToTop(scroll > 450)

      if (footer && button) {
        const footerRect = footer.getBoundingClientRect()
        const buttonRect = button.getBoundingClientRect()

        const buttonOverlapsFooter =
          footerRect.top < buttonRect.bottom &&
          footerRect.bottom > buttonRect.top &&
          footerRect.left < buttonRect.right &&
          footerRect.right > buttonRect.left

        setIsOverFooter(buttonOverlapsFooter)
      }

      if (footer) {
        const footerRect = footer.getBoundingClientRect()

        const footerInViewport =
          footerRect.top < window.innerHeight &&
          footerRect.bottom > 0

        setIsFooterVisible(
          scroll > 80 && footerInViewport
        )
      }
    }

    lenis.on('scroll', updateScrollState)

    const footerObserver = footer
      ? new IntersectionObserver(
          () => {
            updateScrollState({
              scroll: lenis.scroll,
            })
          },
          { threshold: 0.01 }
        )
      : null

    footerObserver?.observe(footer)

    const handleResize = () => {
      updateScrollState({
        scroll: lenis.scroll,
      })
    }

    window.addEventListener('resize', handleResize)

    updateScrollState({
      scroll: lenis.scroll,
    })

    return () => {
      lenis.off('scroll', updateScrollState)
      footerObserver?.disconnect()
      window.removeEventListener('resize', handleResize)

      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Reset posisi scroll hanya ketika rute benar-benar berubah.
  useLayoutEffect(() => {
    setShowBackToTop(false)
    setIsOverFooter(false)
    setIsFooterVisible(false)

    const lenis = lenisRef.current

    if (lenis) {
      // Hentikan gerakan scroll sebelumnya.
      lenis.stop()

      // Pindahkan posisi secara langsung tanpa animasi.
      lenis.scrollTo(0, {
        immediate: true,
        force: true,
      })

      // Aktifkan kembali Lenis setelah posisi diperbarui.
      lenis.start()

      // Sinkronkan kembali ukuran halaman.
      requestAnimationFrame(() => {
        lenis.resize()
      })
    } else {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant',
      })
    }
  }, [location.pathname])

  return (
    <div className="relative isolate min-h-screen">
      <PageBackground />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar hideMobileNav={isFooterVisible} />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Beranda />} />
            <Route
              path="/jelajahi-gym"
              element={<JelajahiGym />}
            />
          </Routes>
        </main>

        <Footer />

        <BackToTop
          lenisRef={lenisRef}
          buttonRef={buttonRef}
          visible={showBackToTop}
          overFooter={isOverFooter}
        />
      </div>
    </div>
  )
}
