'use client'

import { useState, useMemo } from 'react'
import { TALENT_PARTNERS } from '@/lib/data/mock'
import type { Partner } from '@/types'

export function usePartners() {
  const [seasonFilter, setSeasonFilter] = useState<string>('all')

  const partners = useMemo(() => {
    let list: Partner[] = [...TALENT_PARTNERS]
    if (seasonFilter !== 'all') {
      list = list.filter(p => p.season_id === seasonFilter)
    }
    return list.sort((a, b) => b.combined_views - a.combined_views)
  }, [seasonFilter])

  return { partners, seasonFilter, setSeasonFilter }
}
