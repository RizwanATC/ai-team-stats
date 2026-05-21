'use client'

import { SEASONS, PARTNERS, VIDEOS, TALENTS } from '@/lib/data/mock'
import { fmtNum } from '@/lib/utils'
import AdminPageHead from '@/components/admin/AdminPageHead'
import Badge from '@/components/shared/Badge'
import Button from '@/components/shared/Button'
import { PlusIcon, EditIcon } from '@/components/shared/Icons'

const STATUS_TONE: Record<string, 'green' | 'yellow' | 'neutral'> = {
  active:   'green',
  upcoming: 'yellow',
  archived: 'neutral',
}

export default function AdminSeasonsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <AdminPageHead
        title="Seasons"
        subtitle="Manage AI Team season configurations."
        action={
          <Button variant="primary" size="md" icon={<PlusIcon size={14} />}>
            New season
          </Button>
        }
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {SEASONS.map(season => {
          const seasonPartners = PARTNERS.filter(p => p.season_id === season.id)
          const seasonVideos = VIDEOS.filter(v => v.season_id === season.id)
          const totalSeasonViews = seasonVideos.reduce((s, v) => s + v.view_count, 0)

          return (
            <div
              key={season.id}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  padding: '20px 24px',
                  background: `linear-gradient(135deg, oklch(0.18 0.10 ${season.banner_hue}) 0%, var(--surface) 60%)`,
                  borderBottom: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 16,
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                    <h2 style={{ fontSize: 18, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', margin: 0 }}>
                      {season.name}
                    </h2>
                    <Badge tone={STATUS_TONE[season.status] ?? 'neutral'} size="xs">
                      {season.status}
                    </Badge>
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0 }}>{season.description}</p>
                </div>
                <Button variant="ghost" size="sm" icon={<EditIcon size={14} />}>Edit</Button>
              </div>

              <div style={{ padding: '16px 24px', display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)' }}>
                    {TALENTS.filter(t => t.status === 'active').length}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Talents</div>
                </div>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)' }}>
                    {seasonPartners.length}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Partner Duos</div>
                </div>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)' }}>
                    {seasonVideos.length}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Videos</div>
                </div>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)' }}>
                    {fmtNum(totalSeasonViews)}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Season Views</div>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--text-faint)', fontFamily: 'JetBrains Mono, monospace' }}>
                    {season.start_date} → {season.end_date}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: 2 }}>Date Range</div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
