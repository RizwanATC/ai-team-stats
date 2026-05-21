'use client'

import { useMemo } from 'react'
import { SEASONS } from '@/lib/data/mock'
import type { Season } from '@/types'

export function useSeasons(): { seasons: Season[]; activeSeason: Season | null } {
  return useMemo(() => {
    const activeSeason = SEASONS.find(s => s.status === 'active') ?? null
    return { seasons: SEASONS, activeSeason }
  }, [])
}
