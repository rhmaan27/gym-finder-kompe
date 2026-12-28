import { useEffect, useState } from 'react'

// Menyiapkan lembar (mount, layout, raster) satu-dua frame dulu, baru memulai
// animasi masuk. Dengan begitu pekerjaan berat terjadi SEBELUM animasi jalan,
// bukan bersamaan, sehingga gerakannya tidak tersendat di HP.
// will-change dipasang selama animasi, lalu dilepas supaya memori tidak tertahan.
export function useSheetEnter() {
  const [entered, setEntered] = useState(false)
  const [settled, setSettled] = useState(false)

  useEffect(() => {
    let second = 0
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setEntered(true))
    })
    return () => {
      cancelAnimationFrame(first)
      cancelAnimationFrame(second)
    }
  }, [])

  // animationend dari elemen di dalam lembar ikut "naik" ke sini; abaikan, hanya lembarnya sendiri
  const onAnimationEnd = (e) => {
    if (e.target === e.currentTarget) setSettled(true)
  }

  return { entered, settled, onAnimationEnd }
}