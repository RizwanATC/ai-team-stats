'use client'

import { useSeasons } from '@/hooks/useSeasons'
import Badge from '@/components/shared/Badge'
import Link from 'next/link'

export default function SeasonsPage() {
  const { seasons } = useSeasons()

  return (
    <div className="page">
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <Badge tone="red" size="xs">Timeline</Badge>
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', margin: 0 }}>
          Seasons
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 6 }}>
          AI Team history across all seasons
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {seasons.map(season => (
          <Link key={season.id} href={`/seasons/${season.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
            <div
              className="appcard-hover"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                overflow: 'hidden',
                cursor: 'pointer',
                display: 'flex',
              }}
            >
              <div
                style={{
                  width: 8,
                  background: `oklch(0.55 0.20 ${season.banner_hue})`,
                  flexShrink: 0,
                }}
              />
              <div style={{ padding: '24px 28px', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <h2 style={{ fontSize: 20, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', margin: 0 }}>
                    {season.name}
                  </h2>
                  <Badge
                    tone={season.status === 'active' ? 'green' : season.status === 'upcoming' ? 'yellow' : 'neutral'}
                    size="xs"
                  >
                    {season.status}
                  </Badge>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 12 }}>{season.description}</p>
                <div style={{ display: 'flex', gap: 20, fontSize: 12, color: 'var(--text-faint)' }}>
                  <span>{new Date(season.start_date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                  <span>→</span>
                  <span>{new Date(season.end_date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                </div>
              </div>
              <div
                style={{
                  width: 120,
                  background: `linear-gradient(135deg, oklch(0.22 0.12 ${season.banner_hue}), transparent)`,
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                className="hide-mobile"
              >
                <div style={{ fontSize: 36, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: `oklch(0.55 0.20 ${season.banner_hue})`, opacity: 0.5 }}>
                  {season.start_date.slice(0, 4)}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
