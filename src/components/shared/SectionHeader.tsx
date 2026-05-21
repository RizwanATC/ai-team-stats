import type { ReactNode } from 'react'

interface SectionHeaderProps {
  title: string
  eyebrow?: string
  action?: ReactNode
}

export default function SectionHeader({ title, eyebrow, action }: SectionHeaderProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {eyebrow && (
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            {eyebrow}
          </span>
        )}
        <h2 style={{ fontSize: 18, fontWeight: 700, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', margin: 0 }}>
          {title}
        </h2>
      </div>
      {action && <div style={{ flexShrink: 0 }}>{action}</div>}
    </div>
  )
}
