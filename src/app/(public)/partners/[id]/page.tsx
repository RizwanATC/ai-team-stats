'use client'

import { getPartner } from '@/lib/calculations/stats'
import { TALENTS, VIDEOS } from '@/lib/data/mock'
import { fmtNum } from '@/lib/utils'
import AvatarStack from '@/components/shared/AvatarStack'
import Avatar from '@/components/shared/Avatar'
import Badge from '@/components/shared/Badge'
import VideoCard from '@/components/public/VideoCard'
import Link from 'next/link'
import { BackIcon } from '@/components/shared/Icons'

export default function PartnerDetailPage({ params }: { params: { id: string } }) {
  const { id } = params
  const partner = getPartner(id)

  if (!partner) {
    return (
      <div style={{ padding: 40, textAlign: 'center' }}>
        <div style={{ fontSize: 15, color: 'var(--text-muted)' }}>Partner duo not found.</div>
        <Link href="/seasons" style={{ color: 'var(--accent)', fontSize: 13, marginTop: 8, display: 'inline-block' }}>← Back to seasons</Link>
      </div>
    )
  }

  const t1 = TALENTS.find(t => t.slug === partner.t1)!
  const t2 = TALENTS.find(t => t.slug === partner.t2)!

  const total = partner.t1_views + partner.t2_views
  const t1Pct = total > 0 ? (partner.t1_views / total) * 100 : 50
  const t2Pct = 100 - t1Pct

  const partnerVideos = VIDEOS.filter(v => v.partner_id === partner.id)
    .sort((a, b) => b.view_count - a.view_count)

  const t1Videos = VIDEOS.filter(v => v.talent_id === partner.t1 && v.partner_id !== partner.id)
    .sort((a, b) => b.view_count - a.view_count)
    .slice(0, 4)

  const t2Videos = VIDEOS.filter(v => v.talent_id === partner.t2 && v.partner_id !== partner.id)
    .sort((a, b) => b.view_count - a.view_count)
    .slice(0, 4)

  return (
    <div className="page">
      <div>
        <Link href="/seasons" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-faint)', fontSize: 13, textDecoration: 'none', marginBottom: 16 }}>
          <BackIcon size={14} /> Seasons
        </Link>

        <div
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            padding: '32px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap', marginBottom: 24 }}>
            <AvatarStack talents={[t1, t2]} size={64} overlap={16} />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                <h1 style={{ fontSize: 28, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', margin: 0 }}>
                  {partner.pair_name}
                </h1>
                <Badge tone={partner.status === 'active' ? 'green' : 'neutral'} size="sm">
                  {partner.status}
                </Badge>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-faint)' }}>
                {partner.videos} collab videos · Season {partner.season_id.replace('s', '')}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 24 }}>
            {[
              { label: 'Combined Views', value: fmtNum(partner.combined_views) },
              { label: 'Collab Videos', value: String(partner.videos) },
              { label: 'Avg Views/Video', value: fmtNum(Math.round(partner.combined_views / (partner.videos || 1))) },
            ].map(stat => (
              <div key={stat.label} style={{ background: 'var(--surface-2)', borderRadius: 8, padding: '12px 14px', textAlign: 'center' }}>
                <div style={{ fontSize: 18, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)' }}>{stat.value}</div>
                <div style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 3, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{stat.label}</div>
              </div>
            ))}
          </div>

          <div>
            <div style={{ display: 'flex', borderRadius: 6, overflow: 'hidden', height: 10, marginBottom: 10 }}>
              <div style={{ width: `${t1Pct}%`, background: t1.avatar }} />
              <div style={{ width: `${t2Pct}%`, background: t2.avatar }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Avatar talent={t1} size={20} />
                <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{t1.name}</span>
                <span style={{ color: 'var(--text-faint)' }}>{fmtNum(partner.t1_views)} views ({t1Pct.toFixed(0)}%)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: 'var(--text-faint)' }}>{fmtNum(partner.t2_views)} views ({t2Pct.toFixed(0)}%)</span>
                <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{t2.name}</span>
                <Avatar talent={t2} size={20} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {partnerVideos.length > 0 && (
        <div>
          <div style={{ fontWeight: 700, fontSize: 17, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', marginBottom: 14 }}>
            Collab Videos
          </div>
          <div className="video-grid">
            {partnerVideos.map(v => {
              const talent = TALENTS.find(t => t.slug === v.talent_id)
              return <VideoCard key={v.id} video={v} talent={talent} />
            })}
          </div>
        </div>
      )}

      <div className="split-2">
        {[
          { talent: t1, soloVideos: t1Videos },
          { talent: t2, soloVideos: t2Videos },
        ].map(({ talent, soloVideos }) => (
          <div key={talent.id}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <Avatar talent={talent} size={28} />
              <span style={{ fontWeight: 700, fontSize: 15, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)' }}>
                {talent.name}'s Solo Videos
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {soloVideos.length > 0 ? soloVideos.map(v => (
                <VideoCard key={v.id} video={v} talent={talent} layout="horizontal" />
              )) : (
                <div style={{ color: 'var(--text-faint)', fontSize: 13, padding: 16 }}>No solo videos available.</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
