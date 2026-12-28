import { useDeferredValue, useMemo, useState } from 'react'
import { searchEquipment } from '../utils/equipmentSearch'

// `query` mengikuti ketikan seketika (input tidak pernah tertinggal).
// Daftar hasil dihitung dari `term` (nilai tertunda): React mendahulukan
// input, lalu merender hasil saat ada waktu luang. Di HP, ketikan tetap mulus
// tanpa perlu timer debounce yang harus dibersihkan.
export function useEquipmentSearch() {
  const [query, setQuery] = useState('')
  const term = useDeferredValue(query)
  const { active, groups, total } = useMemo(() => searchEquipment(term), [term])

  return { query, setQuery, term, searching: active, groups, total }
}