
import { useInView } from '../hooks/useInView'

// Animasi konten saat masuk viewport.
// Wrapper terpisah agar transform milik elemen anak tetap aman.
export default function Reveal({
  as: Tag = 'div',
  delay = 0,
  className = '',
  children,
}) {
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
