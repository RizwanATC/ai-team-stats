'use client'

import { useState, useMemo } from 'react'
import { VIDEOS } from '@/lib/data/mock'
import type { Video } from '@/types'

export type VideoSortKey = 'views' | 'likes' | 'comments' | 'recent'

export function useVideos() {
  const [talentFilter, setTalentFilter] = useState<string>('all')
  const [sort, setSort] = useState<VideoSortKey>('views')

  const videos = useMemo(() => {
    let list: Video[] = [...VIDEOS]

    if (talentFilter !== 'all') {
      list = list.filter(v => v.talent_id === talentFilter)
    }

    list.sort((a, b) => {
      if (sort === 'views') return b.view_count - a.view_count
      if (sort === 'likes') return b.like_count - a.like_count
      if (sort === 'comments') return b.comment_count - a.comment_count
      if (sort === 'recent') return 0 // already in order
      return 0
    })

    return list
  }, [talentFilter, sort])

  return { videos, talentFilter, setTalentFilter, sort, setSort }
}
