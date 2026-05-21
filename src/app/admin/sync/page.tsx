'use client'

import { useState } from 'react'
import { SYNC_LOGS, TALENTS } from '@/lib/data/mock'
import AdminPageHead from '@/components/admin/AdminPageHead'
import StatCard from '@/components/shared/StatCard'
import Badge from '@/components/shared/Badge'
import Button from '@/components/shared/Button'
import { RefreshIcon, BoltIcon, UsersIcon, CalendarIcon, CheckIcon } from '@/components/shared/Icons'

type Schedule = '6h' | '12h' | '24h' | 'manual'

const STATUS_TONE: Record<string, 'green' | 'yellow' | 'red' | 'blue' | 'neutral'> = {
  success: 'green',
  warning: 'yellow',
  failed:  'red',
  pending: 'neutral',
  running: 'blue',
}

export default function AdminSyncPage() {
  const [schedule, setSchedule] = useState<Schedule>('6h')
  const [syncing, setSyncing] = useState(false)
  const [syncStatus, setSyncStatus] = useState<'idle' | 'running' | 'done' | 'error'>('idle')
  const [syncError, setSyncError] = useState('')

  async function handleSync() {
    setSyncing(true)
    setSyncStatus('running')
    try {
      const res = await fetch('/api/trigger-sync', { method: 'POST' })
      const data = await res.json()
      if (data.ok) {
        setSyncStatus('done')
      } else {
        setSyncError(data.error ?? 'Unknown error')
        setSyncStatus('error')
      }
    } catch (e) {
      setSyncError(String(e))
      setSyncStatus('error')
    } finally {
      setSyncing(false)
      setTimeout(() => { setSyncStatus('idle'); setSyncError('') }, 4000)
    }
  }

  const schedules: { key: Schedule; label: string }[] = [
    { key: '6h',     label: 'Every 6h' },
    { key: '12h',    label: 'Every 12h' },
    { key: '24h',    label: 'Every 24h' },
    { key: 'manual', label: 'Manual only' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <AdminPageHead
        title="Sync Manager"
        subtitle="Manage data sync schedules and run manual syncs."
        action={
          <Button
            variant={syncStatus === 'done' ? 'yellow' : syncStatus === 'error' ? 'danger' : 'primary'}
            size="md"
            icon={syncStatus === 'done' ? <CheckIcon size={14} /> : <RefreshIcon size={14} />}
            onClick={handleSync}
            disabled={syncing}
          >
            {syncStatus === 'running' ? 'Syncing…' : syncStatus === 'done' ? 'Synced!' : syncStatus === 'error' ? 'Failed' : 'Sync now'}
          </Button>
        }
      />

      <div className="kpi-grid">
        <StatCard label="Daily Quota" value="8,200" sub="of 10,000 used" icon={<BoltIcon size={16} />} tone="yellow" />
        <StatCard label="Channels" value={String(TALENTS.length)} sub="Connected" icon={<UsersIcon size={16} />} />
        <StatCard label="Schedule" value={schedule.toUpperCase()} sub="Auto-sync interval" icon={<CalendarIcon size={16} />} />
        <StatCard label="Last Failure" value="May 19" sub="1 rate-limited" icon={<RefreshIcon size={16} />} tone="red" />
      </div>

      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 10 }}>Sync Schedule</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {schedules.map(s => (
            <button
              key={s.key}
              onClick={() => setSchedule(s.key)}
              style={{
                padding: '8px 18px',
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                border: '1px solid',
                fontFamily: 'inherit',
                background: schedule === s.key ? 'var(--accent-soft)' : 'var(--surface)',
                color: schedule === s.key ? 'var(--accent)' : 'var(--text-muted)',
                borderColor: schedule === s.key ? 'rgba(255,45,85,0.3)' : 'var(--border)',
                transition: 'all 0.15s',
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {syncStatus === 'running' && (
        <div style={{ background: 'rgba(63,220,148,0.08)', border: '1px solid rgba(63,220,148,0.2)', borderRadius: 10, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green)', animation: 'pulse 1s infinite' }} />
          <span style={{ fontSize: 13, color: 'var(--green)', fontWeight: 500 }}>
            Syncing {TALENTS.length} channels… This may take up to 60 seconds.
          </span>
        </div>
      )}

      {syncStatus === 'done' && (
        <div style={{ background: 'rgba(63,220,148,0.08)', border: '1px solid rgba(63,220,148,0.2)', borderRadius: 10, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ color: 'var(--green)', display: 'flex' }}><CheckIcon size={16} /></span>
          <span style={{ fontSize: 13, color: 'var(--green)', fontWeight: 500 }}>
            All {TALENTS.length} channels synced successfully.
          </span>
        </div>
      )}

      {syncStatus === 'error' && (
        <div style={{ background: 'rgba(255,45,85,0.08)', border: '1px solid rgba(255,45,85,0.2)', borderRadius: 10, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 500 }}>
            ✗ {syncError}
          </span>
        </div>
      )}

      <div>
        <div style={{ fontWeight: 700, fontSize: 16, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', marginBottom: 12 }}>
          Sync History
        </div>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
          <div className="admin-table-head" style={{ padding: '10px 18px', borderBottom: '1px solid var(--border)', background: 'var(--surface-2)' }}>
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
    </div>
  )
}
