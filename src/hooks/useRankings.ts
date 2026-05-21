'use client'

import { useState, useMemo } from 'react'
import { RANKING_TALENTS, TALENT_PARTNERS } from '@/lib/data/mock'
import type { Talent, Partner } from '@/types'

export type RankingType = 'subs' | 'views' | 'videos' | 'growth'

export function useRankings() {
  const [type, setType] = useState<RankingType>('subs')

  const sortedTalents = useMemo(() => {
    const list = [...RANKING_TALENTS]
    list.sort((a, b) => {
      if (type === 'subs') return b.subs - a.subs
      if (type === 'views') return b.views - a.views
      if (type === 'videos') return b.videos - a.videos
      if (type === 'growth') return b.growth - a.growth
      return 0
    })
    return list
  }, [type])

  const sortedPartners = useMemo(() => {
    return [...TALENT_PARTNERS].sort((a, b) => b.combined_views - a.combined_views)
  }, [])

  return { type, setType, sortedTalents, sortedPartners }
}
