
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const navItems = [
  {
    label: 'Beranda',
    to: '/',
    end: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9" />
        <path d="M9 20v-6h6v6" />
      </svg>
    ),
  },
  {
    label: 'Jelajahi Gym',
    mobileLabel: 'Jelajahi',
    to: '/jelajahi-gym',
    end: false,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z" />
      </svg>
    ),
  },
]

function ThemeIcon({ theme }) {
  if (theme === 'dark') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.42 1.42" />
        <path d="m17.65 17.65 1.42 1.42" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m4.93 19.07 1.42-1.42" />
        <path d="m17.65 6.35 1.42-1.42" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
    </svg>
  )
}

function ThemeToggle({ theme, toggleTheme, mobile = false }) {
  const nextTheme = theme === 'light' ? 'dark' : 'light'
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Aktifkan ${nextTheme === 'dark' ? 'dark' : 'light'} theme`}
      aria-pressed={isDark}
      title={`Ganti ke ${nextTheme === 'dark' ? 'Dark' : 'Light'} Theme`}
      className={`
        flex items-center justify-center
        rounded-full border
        transition-all duration-300
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[var(--focus-ring)]
        focus-visible:ring-offset-2
        focus-visible:ring-offset-[var(--page-bg)]

        ${
          isDark
            ? `
              border-[#536982]/70
              bg-[#34465d]
              text-[#d2dce8]
              hover:bg-[#3b4e65]
            `
            : `
              border-[#d8e0ea]
              bg-white/85
              text-[#526985]
              hover:bg-[#e9eef4]
            `
        }

        ${
          mobile
            ? 'h-11 w-11 shadow-lg shadow-black/10 backdrop-blur-xl'
            : 'h-10 w-10'
        }
      `}
    >
      <ThemeIcon theme={theme} />
    </button>
  )
}

export default function Navbar({ hideMobileNav = false }) {
  const [isScrolled, setIsScrolled] = useState(false)

  const location = useLocation()
  const { theme, toggleTheme } = useTheme()

  const isHome = location.pathname === '/'
  const isDark = theme === 'dark'

  const activeMobileIndex =
    location.pathname.startsWith('/jelajahi-gym') ? 1 : 0

  useEffect(() => {
    const updateScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }

    updateScroll()

    window.addEventListener('scroll', updateScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', updateScroll)
    }
  }, [location.pathname])

  const isTransparent = isHome && !isScrolled

  /* =========================================
     DESKTOP NAVBAR COLORS
  ========================================= */

  // Navbar menyatu dengan hero ketika berada di atas Beranda.
  // Tidak menggunakan blur atau background overlay.
  const desktopHeaderStyle = isTransparent
    ? 'border-transparent bg-transparent shadow-none backdrop-blur-0'
    : isDark
      ? `
        border-[#536982]/40
        bg-[#303e50]/90
        shadow-[0_8px_30px_rgba(0,0,0,0.16)]
        backdrop-blur-md
      `
      : `
        border-[#d8e0ea]/80
        bg-[#f8fafc]/90
        shadow-[0_8px_30px_rgba(27,41,66,0.07)]
        backdrop-blur-md
      `

  // Saat transparan, teks selalu putih karena berada di atas hero navy.
  const desktopTextPrimary = isTransparent
    ? 'text-white'
    : isDark
      ? 'text-[#d2dce8]'
      : 'text-[#26364b]'

  const desktopTextSecondary = isTransparent
    ? 'text-white/75'
    : isDark
      ? 'text-[#aebed2]'
      : 'text-[#718096]'

  const desktopActiveStyle = isTransparent
    ? 'text-white after:bg-white'
    : isDark
      ? 'text-[#e0e7f0] after:bg-[#9eb2ca]'
      : 'text-[#263b56] after:bg-[#526985]'

  const desktopInactiveStyle = isTransparent
    ? 'text-white/75 hover:text-white'
    : isDark
      ? 'text-[#aebed2] hover:text-[#e0e7f0]'
      : 'text-[#718096] hover:text-[#263b56]'

  /* =========================================
     MOBILE NAVBAR COLORS
  ========================================= */

  const mobileNavStyle = isDark
    ? `
      border border-[#536982]/55
      bg-[#303e50]/95
      shadow-[0_8px_30px_rgba(0,0,0,0.25)]
    `
    : `
      border border-[#d8e0ea]/80
      bg-white/95
      shadow-[0_8px_30px_rgba(27,41,66,0.12)]
    `

  const mobileActiveBackground = isDark
    ? 'bg-[#536982]/55'
    : 'bg-[#e9eef4]'

  const mobileTextStyle = isDark
    ? 'text-[#b2c0d1]'
    : 'text-[#718096]'

  const mobileActiveText = isDark
    ? 'text-[#f0f4f9]'
    : 'text-[#263b56]'

  return (
    <>
      {/* =====================================
          DESKTOP NAVIGATION
      ====================================== */}

      <header
        className={`
          fixed inset-x-0 top-0 z-[100]
          hidden md:block
          border-b
          transition-[background-color,border-color,box-shadow,backdrop-filter]
          duration-300 ease-out
          ${desktopHeaderStyle}
        `}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5 lg:px-10">

          {/* Brand */}

          <Link
            to="/"
            className="group flex flex-col"
            aria-label="GymFinder - Beranda"
          >
            <span
              className={`
                font-[Lora] text-xl font-semibold tracking-tight
                transition-colors duration-300
                group-hover:opacity-75
                ${desktopTextPrimary}
              `}
            >
              GymFinder
            </span>

            <span
              className={`
                mt-0.5 text-[9px] font-medium uppercase tracking-[0.2em]
                transition-colors duration-300
                ${desktopTextSecondary}
              `}
            >
              Bandar Lampung
            </span>
          </Link>

          {/* Navigation Links */}

          <nav
            className="flex items-center gap-10"
            aria-label="Navigasi utama"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `
                    relative py-2 text-sm font-medium
                    transition-colors duration-300
                    after:absolute after:bottom-0 after:left-0
                    after:h-[2px] after:w-full
                    after:origin-left after:transition-transform
                    after:duration-300
                    ${
                      isActive
                        ? `${desktopActiveStyle} after:scale-x-100`
                        : `${desktopInactiveStyle} after:scale-x-0`
                    }
                  `
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}

          <div className="flex items-center gap-5">

            <div className="hidden items-center gap-2 lg:flex">
              <span
                className={`
                  h-1.5 w-1.5 rounded-full
                  ${
                    isTransparent
                      ? 'bg-white/80'
                      : isDark
                        ? 'bg-[#9eb2ca]'
                        : 'bg-[#526985]'
                  }
                `}
              />

              <span
                className={`
                  text-[9px] font-medium uppercase tracking-[0.16em]
                  ${desktopTextSecondary}
                `}
              >
                Bandar Lampung
              </span>
            </div>

            <ThemeToggle
              theme={theme}
              toggleTheme={toggleTheme}
            />
          </div>
        </div>
      </header>

      {/* =====================================
          MOBILE THEME TOGGLE
      ====================================== */}

      <div className="fixed right-5 top-5 z-[101] md:hidden">
        <ThemeToggle
          theme={theme}
          toggleTheme={toggleTheme}
          mobile
        />
      </div>

      {/* =====================================
          MOBILE FLOATING BOTTOM NAVIGATION
      ====================================== */}

      <nav
        aria-label="Navigasi mobile"
        aria-hidden={hideMobileNav}
        inert={hideMobileNav}
        className={`
          fixed inset-x-0 bottom-0 z-[100]
          px-5 pb-[calc(1rem+env(safe-area-inset-bottom))]
          md:hidden

          transition-[opacity,translate]
          duration-700
          ease-[cubic-bezier(0.22,1,0.36,1)]

          will-change-[opacity,translate]

          ${
            hideMobileNav
              ? 'translate-y-6 opacity-0 pointer-events-none'
              : 'translate-y-0 opacity-100 pointer-events-auto'
          }

          motion-reduce:translate-y-0
          motion-reduce:transition-none
        `}
      >
        <div
          className={`
            relative mx-auto flex max-w-sm
            items-center justify-around
            rounded-full p-2
            backdrop-blur-xl
            transition-[background-color,border-color,box-shadow]
            duration-300
            ${mobileNavStyle}
          `}
        >

          {/* SLIDING ACTIVE BACKGROUND */}

          <span
            aria-hidden="true"
            className={`
              pointer-events-none
              absolute bottom-2 left-2 top-2
              w-[calc(50%-0.5rem)]
              rounded-full
              shadow-sm
              ${mobileActiveBackground}

              transition-transform
              duration-500
              ease-[cubic-bezier(0.22,1,0.36,1)]

              will-change-transform

              motion-reduce:transition-none
            `}
            style={{
              transform: `translateX(${activeMobileIndex * 100}%)`,
            }}
          />

          {/* MENU ITEMS */}

          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `
                  relative z-10
                  flex min-w-0 flex-1
                  flex-col items-center justify-center
                  gap-1 rounded-full
                  px-3 py-2.5
                  outline-none
                  transition-colors duration-300
                  focus-visible:ring-2
                  focus-visible:ring-[var(--focus-ring)]
                  focus-visible:ring-inset

                  ${
                    isActive
                      ? mobileActiveText
                      : mobileTextStyle
                  }
                `
              }
            >
              {item.icon}

              <span className="text-[10px] font-medium tracking-wide">
                {item.mobileLabel || item.label}
              </span>
            </NavLink>
          ))}

        </div>
      </nav>
    </>
  )
}
