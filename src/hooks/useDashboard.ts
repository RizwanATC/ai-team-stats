'use client'

import { useMemo } from 'react'
import {
  RANKING_TALENTS, SEASONS, TALENT_PARTNERS, VIDEOS,
  TOTAL_TALENTS, TOTAL_SUBS, TOTAL_VIEWS, TOTAL_VIDEOS,
} from '@/lib/data/mock'
import type { DashboardStats } from '@/types'

export function useDashboard(): DashboardStats {
  return useMemo(() => {
    const activeSeason = SEASONS.find(s => s.status === 'active') ?? null

    const topBySubs = [...RANKING_TALENTS]
      .sort((a, b) => b.subs - a.subs)
      .slice(0, 5)

    const topByViews = [...RANKING_TALENTS]
      .sort((a, b) => b.views - a.views)
      .slice(0, 5)

    const latestVideos = VIDEOS.slice(0, 10)

    const topPartner = [...TALENT_PARTNERS]
      .sort((a, b) => b.combined_views - a.combined_views)[0] ?? null

    return {
      totalTalents: TOTAL_TALENTS,
      totalSubs: TOTAL_SUBS,
      totalViews: TOTAL_VIEWS,
      totalVideos: TOTAL_VIDEOS,
      activeSeason,
      topBySubs,
      topByViews,
      latestVideos,
      topPartner,
      lastUpdated: '20 May 2026, 08:00 AM',
    }
  }, [])
}
