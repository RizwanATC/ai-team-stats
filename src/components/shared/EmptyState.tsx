import type { ReactNode } from 'react'
import Button from './Button'

interface EmptyStateProps {
  icon?: ReactNode
  title: string
  sub?: string
  action?: { label: string; onClick: () => void }
}

export default function EmptyState({ icon, title, sub, action }: EmptyStateProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        padding: '60px 24px',
        border: '1px dashed var(--border)',
        borderRadius: 12,
        textAlign: 'center',
      }}
    >
      {icon && (
        <div style={{ fontSize: 32, color: 'var(--text-faint)', marginBottom: 4 }}>
          {icon}
        </div>
      )}
      <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-muted)' }}>{title}</div>
      {sub && <div style={{ fontSize: 13, color: 'var(--text-faint)', maxWidth: 300 }}>{sub}</div>}
      {action && (
        <div style={{ marginTop: 8 }}>
          <Button variant="secondary" onClick={action.onClick}>{action.label}</Button>
        </div>
      )}
    </div>
  )
}
