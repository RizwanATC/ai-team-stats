import type { Talent } from '@/types'
import { fmtNum } from '@/lib/utils'
import { hue } from '@/lib/utils'
import Badge from '@/components/shared/Badge'
import Button from '@/components/shared/Button'
import Link from 'next/link'
import { ArrowIcon } from '@/components/shared/Icons'

interface FeaturedHeroProps {
  talent: Talent
}

export default function FeaturedHero({ talent }: FeaturedHeroProps) {
  const h = hue(talent.name)
  const h2 = (h + 60) % 360

  return (
    <div
      style={{
        borderRadius: 20,
        padding: '52px 56px',
        border: '1px solid var(--border)',
        background: `radial-gradient(ellipse at 80% 50%, oklch(0.22 0.12 ${h}) 0%, var(--surface) 60%)`,
        position: 'relative',
        overflow: 'hidden',
        minHeight: 340,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 20% 80%, oklch(0.18 0.08 ${h2}) 0%, transparent 50%)`,
          pointerEvents: 'none',
        }}
      />

      <div className="hero-grid" style={{ position: 'relative', zIndex: 1 }}>
        <div className="hero-text">
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
              Featured Talent
            </div>
            <h1 style={{ fontSize: 56, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', lineHeight: 1.05, marginBottom: 10 }}>
              {talent.name}
            </h1>
            {talent.aliases.length > 0 && (
              <p style={{ color: 'var(--text-faint)', fontSize: 14 }}>
                Also known as: {talent.aliases.join(', ')}
              </p>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Badge tone="green" size="md">
              +{talent.growth}% growth
            </Badge>
            <Badge tone="neutral" size="md">
              {talent.status}
            </Badge>
          </div>

          <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: 26, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)' }}>
                {fmtNum(talent.subs)}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 3 }}>Subscribers</div>
            </div>
            <div>
              <div style={{ fontSize: 26, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)' }}>
                {fmtNum(talent.views)}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 3 }}>Total Views</div>
            </div>
            <div>
              <div style={{ fontSize: 26, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)' }}>
                {talent.videos}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 3 }}>Videos</div>
            </div>
          </div>

          <div>
            <Link href={`/talents/${talent.slug}`}>
              <Button variant="primary" size="md" icon={<ArrowIcon size={14} />}>
                Open profile
              </Button>
            </Link>
          </div>
        </div>

        <div className="hero-art" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative' }}>
            {/* Glow behind avatar */}
            <div style={{
              position: 'absolute', inset: -28, borderRadius: '50%',
              background: talent.avatar, filter: 'blur(52px)', opacity: 0.55,
            }} />
            {talent.avatar_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={talent.avatar_url}
                alt={talent.name}
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
                style={{
                  width: 240, height: 240, borderRadius: '50%', objectFit: 'cover',
                  border: '4px solid rgba(255,255,255,0.2)',
                  boxShadow: `0 0 80px oklch(0.55 0.22 ${h} / 0.5)`,
                  position: 'relative', zIndex: 1,
                }}
                onError={(e) => {
                  const img = e.currentTarget
                  img.style.display = 'none'
                  const fallback = img.nextElementSibling as HTMLElement | null
                  if (fallback) fallback.style.display = 'flex'
                }}
              />
            ) : null}
            {/* Gradient + initials fallback */}
            <div style={{
              width: 240, height: 240, borderRadius: '50%',
              background: talent.avatar,
              display: talent.avatar_url ? 'none' : 'flex',
              alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Bricolage Grotesque, sans-serif',
              fontWeight: 800, fontSize: 72, color: '#fff',
              border: '4px solid rgba(255,255,255,0.15)',
              boxShadow: `0 0 80px oklch(0.55 0.22 ${h} / 0.45)`,
              position: 'relative', zIndex: 1,
            }}>
              {talent.initials}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
