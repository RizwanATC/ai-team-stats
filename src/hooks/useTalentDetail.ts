'use client'

import { useMemo } from 'react'
import { getTalent, videosByTalent, partnersByTalent } from '@/lib/calculations/stats'
import { TALENTS } from '@/lib/data/mock'
import type { Talent, Video, Partner } from '@/types'

export interface TalentDetailData {
  talent: Talent | null
  videos: Video[]
  topVideos: Video[]
  partners: Partner[]
  avgViews: number
}

export function useTalentDetail(slug: string): TalentDetailData {
  return useMemo(() => {
    const talent = getTalent(slug) ?? null
    if (!talent) {
      return { talent: null, videos: [], topVideos: [], partners: [], avgViews: 0 }
    }

    const videos = videosByTalent(slug)
    const topVideos = [...videos].sort((a, b) => b.view_count - a.view_count).slice(0, 6)
    const partners = partnersByTalent(slug)
    const avgViews = videos.length > 0
      ? Math.round(videos.reduce((s, v) => s + v.view_count, 0) / videos.length)
      : 0

    return { talent, videos, topVideos, partners, avgViews }
  }, [slug])
}

export function getTalentBySlug(slug: string): Talent | null {
  return TALENTS.find(t => t.slug === slug) ?? null
}
