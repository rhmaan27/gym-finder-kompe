import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

// ubah nama file di Storage menjadi alamat gambar yang bisa dibuka
const getPhotoUrl = (path) =>
  path ? supabase.storage.from('gym-photos').getPublicUrl(path).data.publicUrl : null

export function useGyms() {
  const [gyms, setGyms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from('gyms')
        .select(`
          id, name, area, tagline, daily_price, monthly_price, favorite_rank, photo_path,
          gym_equipment ( equipment ( name ) ),
          gym_facilities ( facilities ( name ) )
        `)
        .order('id')

      if (error) {
        setError(error.message)
      } else {
        // ubah bentuk data supaya mudah dipakai komponen
        setGyms(
          data.map((g) => ({
            id: g.id,
            name: g.name,
            area: g.area,
            tagline: g.tagline,
            dailyPrice: g.daily_price,
            monthlyPrice: g.monthly_price,
            favoriteRank: g.favorite_rank,
            photoUrl: getPhotoUrl(g.photo_path),
            equipment: g.gym_equipment.map((x) => x.equipment.name),
            facilities: g.gym_facilities.map((x) => x.facilities.name),
          }))
        )
      }
      setLoading(false)
    }
    load()
  }, [])

  return { gyms, loading, error }
}