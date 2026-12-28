
// Dekorasi: garis detak jantung + gelombang tipis.
// Induknya harus `relative`. pathLength="1" menormalkan panjang garis,
// jadi animasi gambar tidak perlu menghitung panjang path dengan JS.
export default function HeroLine() {

  return (
    <div
      aria-hidden="true"
      className="hero-line pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-30 hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] md:block"
    >
      <svg
        className="h-full w-full overflow-visible"
        viewBox="0 0 1200 200"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          className="hero-line-wave stroke-sky-800/30 transition-opacity duration-500 group-hover:opacity-100"
          d="M0 150 C200 110 400 190 600 150 S1000 110 1200 150"
          pathLength="1"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="hero-line-pulse stroke-navy/25"
          d="M0 120 H360 L385 120 L400 100 L415 120 L440 120 L458 150 L480 20 L505 190 L525 120 L550 120 L572 104 L592 120 H1200"
          pathLength="1"
          strokeWidth="1.5"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}