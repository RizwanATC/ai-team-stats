'use client'

import { getSeason } from '@/lib/calculations/stats'
import { TALENT_PARTNERS, TALENTS, VIDEOS } from '@/lib/data/mock'
import { fmtNum } from '@/lib/utils'
import Badge from '@/components/shared/Badge'
import AvatarStack from '@/components/shared/AvatarStack'
import VideoCard from '@/components/public/VideoCard'
import Link from 'next/link'
import { BackIcon } from '@/components/shared/Icons'

export default function SeasonDetailPage({ params }: { params: { slug: string } }) {
  const { slug } = params
  const season = getSeason(slug)

  if (!season) {
    return (
      <div style={{ padding: 40, textAlign: 'center' }}>
        <div style={{ fontSize: 15, color: 'var(--text-muted)' }}>Season not found.</div>
        <Link href="/seasons" style={{ color: 'var(--accent)', fontSize: 13, marginTop: 8, display: 'inline-block' }}>← Back to seasons</Link>
      </div>
    )
  }

  const seasonPartners = TALENT_PARTNERS.filter(p => p.season_id === season.id)
    .sort((a, b) => b.combined_views - a.combined_views)

  const seasonVideos = VIDEOS.filter(v => v.season_id === season.id)
    .sort((a, b) => b.view_count - a.view_count)
    .slice(0, 8)

  return (
    <div className="page">
      <div>
        <Link href="/seasons" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-faint)', fontSize: 13, textDecoration: 'none', marginBottom: 16 }}>
          <BackIcon size={14} /> All Seasons
        </Link>

        <div
          style={{
            background: `linear-gradient(135deg, oklch(0.22 0.14 ${season.banner_hue}) 0%, var(--surface) 60%)`,
            border: '1px solid var(--border)',
            borderRadius: 16,
            padding: '36px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '30%', background: `linear-gradient(to left, oklch(0.30 0.18 ${season.banner_hue} / 0.3), transparent)`, pointerEvents: 'none' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <Badge tone={season.status === 'active' ? 'green' : season.status === 'upcoming' ? 'yellow' : 'neutral'} size="sm">
                {season.status}
              </Badge>
            </div>
            <h1 style={{ fontSize: 36, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', marginBottom: 8 }}>
              {season.name}
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: 15, marginBottom: 20, maxWidth: 500 }}>
              {season.description}
            </p>
            <div style={{ display: 'flex', gap: 24, fontSize: 13, color: 'var(--text-faint)' }}>
              <span>{new Date(season.start_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              <span>→</span>
              <span>{new Date(season.end_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
          </div>
        </div>
      </div>

      {seasonPartners.length > 0 && (
        <div>
          <div style={{ fontWeight: 700, fontSize: 17, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', marginBottom: 14 }}>
            Partner Rankings
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {seasonPartners.map((partner, i) => {
              const t1 = TALENTS.find(t => t.slug === partner.t1)
              const t2 = TALENTS.find(t => t.slug === partner.t2)
              if (!t1 || !t2) return null

              return (
                <Link key={partner.id} href={`/partners/${partner.id}`} style={{ textDecoration: 'none' }}>
                  <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}>
                    <div style={{ width: 28, height: 28, borderRadius: 6, background: i < 3 ? 'var(--accent-soft)' : 'var(--surface-2)', color: i < 3 ? 'var(--accent)' : 'var(--text-faint)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                      {i + 1}
                    </div>
                    <AvatarStack talents={[t1, t2]} size={32} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text)' }}>{partner.pair_name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2 }}>{partner.videos} videos</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text)' }}>{fmtNum(partner.combined_views)}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-faint)' }}>combined views</div>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      )}

      {seasonVideos.length > 0 && (
        <div>
          <div style={{ fontWeight: 700, fontSize: 17, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', marginBottom: 14 }}>
            Best Videos This Season
          </div>
          <div className="video-grid">
            {seasonVideos.map(video => {
              const talent = TALENTS.find(t => t.slug === video.talent_id)
              return <VideoCard key={video.id} video={video} talent={talent} />
            })}
          </div>
        </div>
      )}
    </div>
  )
}
