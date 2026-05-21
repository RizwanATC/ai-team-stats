'use client'

import { useState } from 'react'
import { VIDEOS, TALENTS, PARTNERS } from '@/lib/data/mock'
import { fmtNum } from '@/lib/utils'
import AdminPageHead from '@/components/admin/AdminPageHead'
import Avatar from '@/components/shared/Avatar'
import Thumbnail from '@/components/shared/Thumbnail'
import Badge from '@/components/shared/Badge'
import Button from '@/components/shared/Button'
import { EyeIcon, CheckIcon } from '@/components/shared/Icons'

type TabType = 'all' | 'untagged' | 'tagged'

export default function AdminVideosPage() {
  const [tab, setTab] = useState<TabType>('all')

  const filtered = VIDEOS.filter(v => {
    if (tab === 'untagged') return !v.partner_id
    if (tab === 'tagged') return !!v.partner_id
    return true
  })

  const tabs: { key: TabType; label: string; count: number }[] = [
    { key: 'all',      label: 'All',      count: VIDEOS.length },
    { key: 'untagged', label: 'Untagged', count: VIDEOS.filter(v => !v.partner_id).length },
    { key: 'tagged',   label: 'Tagged',   count: VIDEOS.filter(v => !!v.partner_id).length },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <AdminPageHead
        title="Videos"
        subtitle={`${VIDEOS.length} published videos in the system.`}
      />

      <div style={{ display: 'flex', gap: 4, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 3, width: 'fit-content' }}>
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            style={{
              padding: '6px 14px',
              borderRadius: 6,
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              border: 'none',
              fontFamily: 'inherit',
              background: tab === t.key ? 'var(--accent)' : 'transparent',
              color: tab === t.key ? '#fff' : 'var(--text-muted)',
              transition: 'background 0.15s',
            }}
          >
            {t.label} ({t.count})
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.map(video => {
          const talent = TALENTS.find(t => t.slug === video.talent_id)
          const partner = video.partner_id ? PARTNERS.find(p => p.id === video.partner_id) : null

          return (
            <div
              key={video.id}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: '12px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <Thumbnail video={video} width={72} aspect={16 / 9} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: 4 }}>
                  {video.title}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  {talent && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Avatar talent={talent} size={18} />
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{talent.name}</span>
                    </div>
                  )}
                  <span style={{ fontSize: 11, color: 'var(--text-faint)' }}>{fmtNum(video.view_count)} views</span>
                  <span style={{ fontSize: 11, color: 'var(--text-faint)' }}>{video.published_ago} ago</span>
                  {partner && <Badge tone="blue" size="xs">{partner.pair_name}</Badge>}
                  {!video.partner_id && <Badge tone="yellow" size="xs">Untagged</Badge>}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                {!video.partner_id && (
                  <Button variant="secondary" size="sm" icon={<CheckIcon size={12} />}>Tag</Button>
                )}
                <Button variant="ghost" size="sm" icon={<EyeIcon size={12} />}>Hide</Button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
