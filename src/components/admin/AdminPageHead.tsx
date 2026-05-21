import type { ReactNode } from 'react'
import Badge from '@/components/shared/Badge'

interface AdminPageHeadProps {
  title: string
  subtitle?: string
  action?: ReactNode
}

export default function AdminPageHead({ title, subtitle, action }: AdminPageHeadProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 4 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Badge tone="red" size="xs">Admin</Badge>
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', margin: 0 }}>
          {title}
        </h1>
        {subtitle && (
          <p style={{ fontSize: 13.5, color: 'var(--text-muted)', margin: 0 }}>{subtitle}</p>
        )}
      </div>
      {action && <div style={{ flexShrink: 0 }}>{action}</div>}
    </div>
  )
}
