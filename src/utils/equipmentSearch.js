import { equipmentGroups } from '../data/gyms'

// huruf kecil, tanpa aksen, simbol jadi spasi: "T-Bar Row" -> "t bar row"
const normalize = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

// tambahkan versi tanpa spasi supaya "tbar" atau "pullup" tetap ketemu
const toKey = (s) => {
  const n = normalize(s)
  return n + ' ' + n.replace(/ /g, '')
}

// indeks dibangun SEKALI saat modul dimuat, bukan tiap ketikan
const index = equipmentGroups.map((g) => ({
  title: g.title,
  subtitle: g.subtitle,
  key: toKey([g.title, g.subtitle].filter(Boolean).join(' ')),
  items: g.items.map((item) => ({ item, key: toKey(item) })),
}))

// Setiap kata harus cocok dengan nama alat, atau (untuk kata 3 huruf ke atas)
// nama kategorinya, jadi "dada", "chest", atau "kaki" menampilkan semua alat di
// kategori itu. Kata pendek seperti "t" pada "t-bar" hanya dicocokkan ke nama alat,
// supaya tidak ikut menarik alat lain lewat nama kategori.
// Urutan kategori dan alat mengikuti data asli.
export function searchEquipment(query) {
  const tokens = normalize(query).split(' ').filter(Boolean)
  if (tokens.length === 0) return { active: false, groups: [], total: 0 }

  const compact = tokens.join('')
  const groups = []
  let total = 0

  for (const g of index) {
    const items = []
    for (const it of g.items) {
      if (
        it.key.includes(compact) ||
        tokens.every((t) => it.key.includes(t) || (t.length >= 3 && g.key.includes(t)))
      ) {
        items.push(it.item)
      }
    }
    if (items.length > 0) {
      groups.push({ title: g.title, subtitle: g.subtitle, items })
      total += items.length
    }
  }

  return { active: true, groups, total }
}