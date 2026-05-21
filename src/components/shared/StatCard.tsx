import type { ReactNode } from 'react'

type Tone = 'default' | 'red' | 'green' | 'yellow'

interface StatCardProps {
  label: string
  value: string
  sub?: string
  icon?: ReactNode
  tone?: Tone
  trend?: 'up' | 'down' | null
}

const toneAccent: Record<Tone, string> = {
  default: 'var(--accent)',
  red:     'var(--accent)',
  green:   'var(--green)',
  yellow:  'var(--accent-2)',
}

const toneBg: Record<Tone, string> = {
  default: 'var(--accent-soft)',
  red:     'var(--accent-soft)',
  green:   'rgba(63,220,148,0.12)',
  yellow:  'rgba(255,204,74,0.12)',
}

export default function StatCard({ label, value, sub, icon, tone = 'default', trend }: StatCardProps) {
  const accent = toneAccent[tone]
  const bg = toneBg[tone]

  return (
    <div
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-faint)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          {label}
        </span>
        {icon && (
          <div style={{ width: 32, height: 32, borderRadius: 8, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: accent }}>
            {icon}
          </div>
        )}
      </div>
      <div>
        <div style={{ fontSize: 28, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', lineHeight: 1 }}>
          {value}
        </div>
        {(sub || trend) && (
          <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: trend === 'up' ? 'var(--green)' : trend === 'down' ? 'var(--accent)' : 'var(--text-faint)' }}>
            {trend === 'up' && <span>↑</span>}
            {trend === 'down' && <span>↓</span>}
            {sub && <span>{sub}</span>}
          </div>
        )}
      </div>
    </div>
  )
}
