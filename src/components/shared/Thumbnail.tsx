import type { Video } from '@/types'
import { PlayIcon } from './Icons'

interface ThumbnailProps {
  video: Video
  width?: number | string
  aspect?: number
}

export default function Thumbnail({ video, width = '100%', aspect = 16 / 9 }: ThumbnailProps) {
  const isRealImage = video.thumbnail.startsWith('http')

  return (
    <div
      style={{
        width,
        aspectRatio: String(aspect),
        borderRadius: 8,
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
        background: isRealImage ? '#111' : video.thumbnail,
      }}
    >
      {isRealImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={video.thumbnail}
          alt={video.title}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
      )}

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: 'rgba(0,0,0,0.55)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
          }}
        >
          <PlayIcon size={14} />
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 6,
          right: 6,
          background: 'rgba(0,0,0,0.75)',
          color: '#fff',
          fontSize: 10,
          fontWeight: 600,
          padding: '2px 6px',
          borderRadius: 4,
          fontFamily: 'JetBrains Mono, monospace',
        }}
      >
        {video.duration}
      </div>
    </div>
  )
}
