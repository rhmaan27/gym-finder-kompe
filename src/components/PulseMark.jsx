// Versi mini garis detak untuk layar kecil, tempat HeroLine disembunyikan.
// Memakai aturan CSS `.hero-line` yang sama, jadi tergambar sekali dengan animasi yang sama.
// Ditaruh di dalam alur teks (bukan melayang di belakang), jadi tidak bisa menabrak foto atau teks.
export default function PulseMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 40"
      fill="none"
      className="hero-line mb-5 h-8 w-32 md:hidden"
    >
      <path
        className="hero-line-pulse stroke-navy/40"
        d="M0 22 H46 L52 22 L57 17 L62 22 H70 L75 28 L83 4 L91 36 L97 22 H104 L109 18 L114 22 H160"
        pathLength="1"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}