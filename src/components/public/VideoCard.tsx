import type { Video, Talent } from '@/types'
import { fmtNum } from '@/lib/utils'
import Avatar from '@/components/shared/Avatar'
import Thumbnail from '@/components/shared/Thumbnail'

interface VideoCardProps {
  video: Video
  talent?: Talent
  layout?: 'vertical' | 'horizontal'
}

function isShort(duration: string): boolean {
  // "0:XX" = under 1 minute = YouTube Short
  const parts = duration.split(':')
  return parts.length === 2 && parts[0] === '0' && duration !== '0:00'
}

function videoHref(video: Video): string {
  const id = video.youtube_video_id || video.id
  if (isShort(video.duration)) return `https://www.youtube.com/shorts/${id}`
  return `https://www.youtube.com/watch?v=${id}`
}

export default function VideoCard({ video, talent, layout = 'vertical' }: VideoCardProps) {
  if (layout === 'horizontal') {
    return (
      <a
        href={videoHref(video)}
        target="_blank"
        rel="noopener noreferrer"
        style={{ textDecoration: 'none', display: 'block' }}
      >
        <div
          className="appcard-hover"
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 10,
            padding: 12,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            cursor: 'pointer',
          }}
        >
          <Thumbnail video={video} width={100} aspect={16 / 9} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', lineHeight: 1.4, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
              {video.title}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
              {talent && <Avatar talent={talent} size={18} />}
              <span style={{ fontSize: 11, color: 'var(--text-faint)' }}>{talent?.name}</span>
              <span style={{ fontSize: 11, color: 'var(--text-faint)' }}>·</span>
              <span style={{ fontSize: 11, color: 'var(--text-faint)' }}>{fmtNum(video.view_count)} views</span>
            </div>
          </div>
        </div>
      </a>
    )
  }

  return (
    <a
      href={videoHref(video)}
      target="_blank"
      rel="noopener noreferrer"
      style={{ textDecoration: 'none', display: 'block' }}
    >
      <div
        className="appcard-hover"
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 10,
          overflow: 'hidden',
          cursor: 'pointer',
        }}
      >
        <Thumbnail video={video} />
        <div style={{ padding: '12px 14px' }}>
          {talent && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Avatar talent={talent} size={22} />
              <span style={{ fontSize: 11, color: 'var(--text-faint)', fontWeight: 500 }}>{talent.name}</span>
            </div>
          )}
          <div
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: 'var(--text)',
              lineHeight: 1.4,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              marginBottom: 8,
            }}
          >
            {video.title}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-faint)' }}>
            <span>{fmtNum(video.view_count)} views</span>
            <span>{video.published_ago} ago</span>
          </div>
        </div>
      </div>
    </a>
  )
}
