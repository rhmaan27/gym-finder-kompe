
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

// =========================================
// GYM DATA CACHE
// =========================================

let cachedGyms = null
let pendingRequest = null

// =========================================
// PHOTO URL
// =========================================

const getPhotoUrl = (path) =>
  path
    ? supabase.storage.from('gym-photos').getPublicUrl(path).data.publicUrl
    : null

// =========================================
// FETCH GYM DATA
// =========================================

async function fetchGyms() {
  const { data, error } = await supabase
    .from('gyms')
    .select(`
      id, name, area, tagline, daily_price, monthly_price, favorite_rank, photo_path,
      gym_equipment ( equipment ( name ) ),
      gym_facilities ( facilities ( name ) )
    `)
    .order('id')

  if (error) {
    throw new Error(error.message)
  }

  return data.map((g) => ({
    id: g.id,
    name: g.name,
    area: g.area,
    tagline: g.tagline,
    dailyPrice: g.daily_price,
    monthlyPrice: g.monthly_price,
    favoriteRank: g.favorite_rank,
    photoUrl: getPhotoUrl(g.photo_path),
    equipment: (g.gym_equipment ?? []).map(
      (x) => x.equipment.name,
    ),
    facilities: (g.gym_facilities ?? []).map(
      (x) => x.facilities.name,
    ),
  }))
}

// =========================================
// SHARED GYM REQUEST
// =========================================

function getGyms() {
  // Gunakan cache jika data sudah tersedia.
  if (cachedGyms !== null) {
    return Promise.resolve(cachedGyms)
  }

  // Gunakan request yang sedang berjalan jika ada.
  if (pendingRequest) {
    return pendingRequest
  }

  pendingRequest = fetchGyms()
    .then((data) => {
      cachedGyms = data
      return data
    })
    .finally(() => {
      pendingRequest = null
    })

  return pendingRequest
}

// =========================================
// USE GYMS HOOK
// =========================================

export function useGyms() {
  const [gyms, setGyms] = useState(() => cachedGyms ?? [])
  const [loading, setLoading] = useState(
    () => cachedGyms === null,
  )
  const [error, setError] = useState(null)

  useEffect(() => {
    // Data sudah tersedia: langsung gunakan cache.
    if (cachedGyms !== null) {
      setGyms(cachedGyms)
      setLoading(false)
      return
    }

    let cancelled = false

    async function load() {
      try {
        const data = await getGyms()

        if (cancelled) return

        setGyms(data)
        setError(null)
      } catch (err) {
        if (cancelled) return

        setError(err.message)
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    load()

    return () => {
      cancelled = true
    }
  }, [])

  return {
    gyms,
    loading,
    error,
  }
}
