import { useInView } from '../hooks/useInView'

// Pembungkus animasi muncul saat scroll.
// Dipasang sebagai wrapper, bukan di elemen anak, supaya tidak bentrok
// dengan transform milik anak (contoh: hover:-translate-y-1 di GymCard).
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children }) {
  const [ref, inView] = useInView()

  return (
    <Tag
      ref={ref}
      data-visible={inView}
      style={{ '--reveal-delay': `${delay}ms` }}
      className={`reveal ${className}`}
    >
      {children}
    </Tag>
  )
}