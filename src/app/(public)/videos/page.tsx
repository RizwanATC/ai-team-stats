'use client'

import { useVideos } from '@/hooks/useVideos'
import type { VideoSortKey } from '@/hooks/useVideos'
import { TALENTS } from '@/lib/data/mock'
import VideoCard from '@/components/public/VideoCard'
import Badge from '@/components/shared/Badge'
import EmptyState from '@/components/shared/EmptyState'
import { FilmIcon } from '@/components/shared/Icons'

const SORT_OPTIONS: { key: VideoSortKey; label: string }[] = [
  { key: 'views',    label: 'Most Views' },
  { key: 'likes',    label: 'Most Liked' },
  { key: 'comments', label: 'Most Comments' },
  { key: 'recent',   label: 'Recent' },
]

export default function VideosPage() {
  const { videos, talentFilter, setTalentFilter, sort, setSort } = useVideos()

  return (
    <div className="page">
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <Badge tone="red" size="xs">Content</Badge>
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', margin: 0 }}>
          Videos
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 6 }}>
          {videos.length} video{videos.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <select
          value={talentFilter}
          onChange={e => setTalentFilter(e.target.value)}
          style={{
            background: 'var(--surface-2)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: '8px 12px',
            color: 'var(--text)',
            fontSize: 13,
            outline: 'none',
            fontFamily: 'inherit',
            cursor: 'pointer',
          }}
        >
          <option value="all">All Talents</option>
          {TALENTS.map(t => (
            <option key={t.id} value={t.slug}>{t.name}</option>
          ))}
        </select>

        <div style={{ display: 'flex', gap: 4, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 3 }}>
          {SORT_OPTIONS.map(opt => (
            <button
              key={opt.key}
              onClick={() => setSort(opt.key)}
              style={{
                padding: '5px 12px',
                borderRadius: 6,
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
                border: 'none',
                fontFamily: 'inherit',
                background: sort === opt.key ? 'var(--accent)' : 'transparent',
                color: sort === opt.key ? '#fff' : 'var(--text-muted)',
                transition: 'background 0.15s',
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {videos.length === 0 ? (
        <EmptyState
          icon={<FilmIcon size={32} />}
          title="No videos found"
          sub="Try selecting a different talent or sorting option."
          action={{ label: 'Show all', onClick: () => setTalentFilter('all') }}
        />
      ) : (
        <div className="video-grid">
          {videos.map(video => {
            const talent = TALENTS.find(t => t.slug === video.talent_id)
            return <VideoCard key={video.id} video={video} talent={talent} />
          })}
        </div>
      )}
    </div>
  )
}
