import type { ReactNode } from 'react'

interface QuickActionProps {
  icon: ReactNode
  title: string
  sub?: string
  onClick?: () => void
  tone?: 'default' | 'red' | 'green' | 'yellow'
}

const toneColors = {
  default: { bg: 'var(--surface-2)', icon: 'var(--text-muted)' },
  red:     { bg: 'var(--accent-soft)', icon: 'var(--accent)' },
  green:   { bg: 'rgba(63,220,148,0.12)', icon: 'var(--green)' },
  yellow:  { bg: 'rgba(255,204,74,0.12)', icon: 'var(--accent-2)' },
}

export default function QuickAction({ icon, title, sub, onClick, tone = 'default' }: QuickActionProps) {
  const colors = toneColors[tone]

  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 10,
        padding: 16,
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'border-color 0.15s',
        fontFamily: 'inherit',
        width: '100%',
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border-strong)' }}
      onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)' }}
    >
      <div style={{ width: 36, height: 36, borderRadius: 8, background: colors.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.icon }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text)' }}>{title}</div>
        {sub && <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2 }}>{sub}</div>}
      </div>
    </button>
  )
}
