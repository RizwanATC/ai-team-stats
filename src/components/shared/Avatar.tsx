import type { Talent } from '@/types'

interface AvatarProps {
  talent: Talent
  size?: number
  ring?: boolean
  ringColor?: string
}

export default function Avatar({ talent, size = 40, ring = false, ringColor }: AvatarProps) {
  const ringStyle = ring
    ? { boxShadow: `0 0 0 2px ${ringColor ?? 'var(--accent)'}, 0 0 0 4px #0a0a0b` }
    : {}

  const base: React.CSSProperties = {
    width: size,
    height: size,
    borderRadius: '50%',
    flexShrink: 0,
    ...ringStyle,
  }

  const gradientFallback: React.CSSProperties = {
    ...base,
    background: talent.avatar,
    display: 'none',         // hidden by default when avatar_url exists
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Bricolage Grotesque, sans-serif',
    fontWeight: 700,
    fontSize: size * 0.35,
    color: '#fff',
  }

  if (talent.avatar_url) {
    return (
      <span style={{ position: 'relative', display: 'inline-flex', flexShrink: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={talent.avatar_url}
          alt={talent.name}
          referrerPolicy="no-referrer"
          crossOrigin="anonymous"
          style={{ ...base, objectFit: 'cover' }}
          onError={(e) => {
            const img = e.currentTarget
            img.style.display = 'none'
            const fallback = img.nextElementSibling as HTMLElement | null
            if (fallback) fallback.style.display = 'flex'
          }}
        />
        {/* Gradient fallback shown if image fails */}
        <span style={gradientFallback}>{talent.initials}</span>
      </span>
    )
  }

  return (
    <div
      style={{
        ...base,
        background: talent.avatar,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Bricolage Grotesque, sans-serif',
        fontWeight: 700,
        fontSize: size * 0.35,
        color: '#fff',
      }}
    >
      {talent.initials}
    </div>
  )
}
