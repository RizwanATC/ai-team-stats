'use client'

import { TALENTS, PARTNERS, VIDEOS, SYNC_LOGS, TOTAL_TALENTS, TOTAL_VIDEOS } from '@/lib/data/mock'
import { fmtNum } from '@/lib/utils'
import AdminPageHead from '@/components/admin/AdminPageHead'
import QuickAction from '@/components/admin/QuickAction'
import StatCard from '@/components/shared/StatCard'
import Badge from '@/components/shared/Badge'
import Avatar from '@/components/shared/Avatar'
import Button from '@/components/shared/Button'
import {
  UsersIcon, FilmIcon, RefreshIcon, BoltIcon, PlusIcon,
  SettingsIcon, TrendIcon, PartnerIcon, CheckIcon,
} from '@/components/shared/Icons'
import Link from 'next/link'

const STATUS_TONE: Record<string, 'green' | 'yellow' | 'red' | 'blue' | 'neutral'> = {
  success: 'green',
  warning: 'yellow',
  failed:  'red',
  pending: 'neutral',
  running: 'blue',
}

export default function AdminOverviewPage() {
  const untaggedVideos = VIDEOS.filter(v => !v.partner_id).slice(0, 5)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      <AdminPageHead
        title="Overview"
        subtitle="Dashboard summary and system status."
        action={
          <Link href="/admin/sync">
            <Button variant="primary" size="md" icon={<RefreshIcon size={14} />}>
              Sync now
            </Button>
          </Link>
        }
      />

      <div className="kpi-grid">
        <StatCard label="Talents" value={String(TOTAL_TALENTS)} sub="Active creators" icon={<UsersIcon size={16} />} />
        <StatCard label="Active Duos" value={String(PARTNERS.length)} sub="Season 2026" icon={<PartnerIcon size={16} />} />
        <StatCard label="Total Videos" value={fmtNum(TOTAL_VIDEOS)} sub="Published" icon={<FilmIcon size={16} />} />
        <StatCard label="API Quota" value="8,200" sub="10,000 daily limit" icon={<BoltIcon size={16} />} tone="yellow" />
      </div>

      <div>
        <div style={{ fontWeight: 700, fontSize: 16, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', marginBottom: 12 }}>
          Recent Sync Logs
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
          <div className="admin-table-head" style={{ padding: '10px 18px', borderBottom: '1px solid var(--border)' }}>
            {['#', 'Message', 'Type', 'Status', 'Started', 'Duration', ''].map((h, i) => (
              <div key={i} style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{h}</div>
            ))}
          </div>
          {SYNC_LOGS.map((log, i) => (
            <div key={log.id} className="admin-table-row" style={{ padding: '12px 18px', borderBottom: i < SYNC_LOGS.length - 1 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ fontSize: 12, color: 'var(--text-faint)', fontFamily: 'JetBrains Mono, monospace' }}>{i + 1}</div>
              <div style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500 }}>{log.message}</div>
              <div><Badge tone="neutral" size="xs">{log.type}</Badge></div>
              <div><Badge tone={STATUS_TONE[log.status] ?? 'neutral'} size="xs">{log.status}</Badge></div>
              <div style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'JetBrains Mono, monospace' }}>{log.started}</div>
              <div style={{ fontSize: 11, color: 'var(--text-faint)', fontFamily: 'JetBrains Mono, monospace' }}>{log.duration}</div>
              <div />
            </div>
          ))}
        </div>
      </div>

      <div>
        <div style={{ fontWeight: 700, fontSize: 16, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', marginBottom: 12 }}>
          Quick Actions
        </div>
        <div className="quick-nav">
          <QuickAction icon={<RefreshIcon size={18} />} title="Sync All" sub="Update all channels" tone="green" />
          <QuickAction icon={<PlusIcon size={18} />} title="Add Talent" sub="Onboard new creator" tone="default" />
          <QuickAction icon={<PartnerIcon size={18} />} title="Create Duo" sub="Pair two talents" tone="default" />
          <QuickAction icon={<SettingsIcon size={18} />} title="Settings" sub="App configuration" tone="default" />
          <QuickAction icon={<TrendIcon size={18} />} title="Reports" sub="Export CSV data" tone="yellow" />
        </div>
      </div>

      <div>
        <div style={{ fontWeight: 700, fontSize: 16, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', marginBottom: 12 }}>
          Untagged Videos ({untaggedVideos.length})
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
          {untaggedVideos.map((video, i) => {
            const talent = TALENTS.find(t => t.slug === video.talent_id)
            return (
              <div key={video.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 18px', borderBottom: i < untaggedVideos.length - 1 ? '1px solid var(--border)' : 'none' }}>
                {talent && <Avatar talent={talent} size={28} />}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{video.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 2 }}>{talent?.name} · {fmtNum(video.view_count)} views · {video.published_ago} ago</div>
                </div>
                <Badge tone="yellow" size="xs">Untagged</Badge>
                <Button variant="ghost" size="sm" icon={<CheckIcon size={12} />}>Tag</Button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
