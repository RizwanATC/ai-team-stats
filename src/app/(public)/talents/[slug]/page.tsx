'use client'

import { useTalentDetail } from '@/hooks/useTalentDetail'
import { fmtNum, hue } from '@/lib/utils'
import { TALENTS } from '@/lib/data/mock'
import Avatar from '@/components/shared/Avatar'
import AvatarStack from '@/components/shared/AvatarStack'
import Badge from '@/components/shared/Badge'
import VideoCard from '@/components/public/VideoCard'
import { BigSparkline } from '@/components/shared/Sparkline'
import Link from 'next/link'
import { BackIcon, ExtIcon, TrendIcon } from '@/components/shared/Icons'

export default function TalentDetailPage({ params }: { params: { slug: string } }) {
  const { slug } = params
  const { talent, videos, topVideos, partners, avgViews } = useTalentDetail(slug)

  if (!talent) {
    return (
      <div style={{ padding: 40, textAlign: 'center' }}>
        <div style={{ fontSize: 15, color: 'var(--text-muted)' }}>Talent not found.</div>
        <Link href="/talents" style={{ color: 'var(--accent)', fontSize: 13, marginTop: 8, display: 'inline-block' }}>← Back to talents</Link>
      </div>
    )
  }

  const h = hue(talent.name)
  const h2 = (h + 60) % 360

  return (
    <div className="page">
      <div>
        <Link href="/talents" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-faint)', fontSize: 13, textDecoration: 'none', marginBottom: 16 }}>
          <BackIcon size={14} /> All Talents
        </Link>

        <div
          style={{
            background: `radial-gradient(ellipse at 70% 50%, oklch(0.22 0.12 ${h}) 0%, var(--surface) 65%)`,
            border: '1px solid var(--border)',
            borderRadius: 16,
            padding: '32px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 30% 80%, oklch(0.18 0.08 ${h2}) 0%, transparent 50%)`, pointerEvents: 'none' }} />

          <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'flex-start', gap: 24, flexWrap: 'wrap' }}>
            <Avatar talent={talent} size={80} ring ringColor="rgba(255,255,255,0.2)" />
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
                <h1 style={{ fontSize: 32, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', margin: 0 }}>
                  {talent.name}
                </h1>
                <Badge tone={talent.status === 'active' ? 'green' : 'neutral'} size="sm">
                  {talent.status}
                </Badge>
              </div>

              {talent.aliases.length > 0 && (
                <p style={{ color: 'var(--text-faint)', fontSize: 14, marginBottom: 12 }}>
                  {talent.aliases.join(' · ')}
                </p>
              )}

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
                <a href={talent.social.youtube} target="_blank" rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.08)', border: '1px solid var(--border)', borderRadius: 6, padding: '5px 12px', fontSize: 12, color: 'var(--text-muted)', textDecoration: 'none' }}>
                  <ExtIcon size={12} /> YouTube
                </a>
                <a href={talent.social.instagram} target="_blank" rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.08)', border: '1px solid var(--border)', borderRadius: 6, padding: '5px 12px', fontSize: 12, color: 'var(--text-muted)', textDecoration: 'none' }}>
                  <ExtIcon size={12} /> Instagram
                </a>
                <a href={talent.social.tiktok} target="_blank" rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.08)', border: '1px solid var(--border)', borderRadius: 6, padding: '5px 12px', fontSize: 12, color: 'var(--text-muted)', textDecoration: 'none' }}>
                  <ExtIcon size={12} /> TikTok
                </a>
              </div>

              <div className="profile-stats">
                {[
                  { label: 'Subscribers', value: fmtNum(talent.subs) },
                  { label: 'Total Views', value: fmtNum(talent.views) },
                  { label: 'Videos', value: String(talent.videos) },
                  { label: 'Avg Views', value: fmtNum(avgViews) },
                  { label: 'Growth', value: `+${talent.growth}%`, green: true },
                ].map(stat => (
                  <div key={stat.label} style={{ background: 'rgba(0,0,0,0.2)', borderRadius: 8, padding: '12px 14px' }}>
                    <div style={{ fontSize: 18, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: stat.green ? 'var(--green)' : 'var(--text)' }}>
                      {stat.value}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 3, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {topVideos.length > 0 && (
        <div>
          <div style={{ fontWeight: 700, fontSize: 17, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', marginBottom: 14 }}>
            Top Videos
          </div>
          <div className="video-grid">
            {topVideos.map(v => (
              <VideoCard key={v.id} video={v} talent={talent} />
            ))}
          </div>
        </div>
      )}

      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <span style={{ color: 'var(--text-faint)', display: 'flex' }}><TrendIcon size={16} /></span>
          <span style={{ fontWeight: 700, fontSize: 17, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)' }}>
            12-Month Growth Trend
          </span>
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
          <BigSparkline seed={talent.slug} color="var(--accent)" height={120} />
        </div>
      </div>

      {partners.length > 0 && (
        <div>
          <div style={{ fontWeight: 700, fontSize: 17, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', marginBottom: 14 }}>
            Partner History
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {partners.map(partner => {
              const otherSlug = partner.t1 === slug ? partner.t2 : partner.t1
              const other = TALENTS.find(t => t.slug === otherSlug)
              if (!other) return null
              return (
                <Link key={partner.id} href={`/partners/${partner.id}`} style={{ textDecoration: 'none' }}>
                  <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}>
                    <AvatarStack talents={[talent, other]} size={34} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text)' }}>{partner.pair_name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2 }}>{partner.videos} videos · {fmtNum(partner.combined_views)} combined views</div>
                    </div>
                    <Badge tone={partner.status === 'active' ? 'green' : 'neutral'} size="xs">{partner.status}</Badge>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
