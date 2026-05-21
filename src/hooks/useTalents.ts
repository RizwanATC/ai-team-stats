'use client'

import { useState, useMemo } from 'react'
import { TALENTS } from '@/lib/data/mock'
import type { Talent } from '@/types'

export type TalentSortKey = 'subs' | 'views' | 'videos' | 'growth' | 'name'

export function useTalents() {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<TalentSortKey>('subs')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const filtered = useMemo(() => {
    let list: Talent[] = [...TALENTS]

    if (query.trim()) {
      const q = query.trim().toLowerCase()
      list = list.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.aliases.some(a => a.toLowerCase().includes(q)) ||
        t.slug.includes(q)
      )
    }

    if (statusFilter !== 'all') {
      list = list.filter(t => t.status === statusFilter)
    }

    list.sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name)
      if (sort === 'subs') return b.subs - a.subs
      if (sort === 'views') return b.views - a.views
      if (sort === 'videos') return b.videos - a.videos
      if (sort === 'growth') return b.growth - a.growth
      return 0
    })

    return list
  }, [query, sort, statusFilter])

  return { query, setQuery, sort, setSort, statusFilter, setStatusFilter, filtered }
}
