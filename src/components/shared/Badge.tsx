type Tone = 'neutral' | 'red' | 'yellow' | 'green' | 'blue' | 'live'
type Size = 'xs' | 'sm' | 'md'

interface BadgeProps {
  children: React.ReactNode
  tone?: Tone
  size?: Size
  style?: React.CSSProperties
}

const toneStyles: Record<Tone, React.CSSProperties> = {
  neutral: { background: 'var(--surface-2)', color: 'var(--text-muted)', border: '1px solid var(--border)' },
  red:     { background: 'var(--accent-soft)', color: 'var(--accent)', border: '1px solid rgba(255,45,85,0.25)' },
  yellow:  { background: 'rgba(255,204,74,0.14)', color: 'var(--accent-2)', border: '1px solid rgba(255,204,74,0.25)' },
  green:   { background: 'rgba(63,220,148,0.14)', color: 'var(--green)', border: '1px solid rgba(63,220,148,0.25)' },
  blue:    { background: 'rgba(99,179,237,0.14)', color: '#63b3ed', border: '1px solid rgba(99,179,237,0.25)' },
  live:    { background: 'var(--accent)', color: '#fff', border: 'none' },
}

const sizeStyles: Record<Size, React.CSSProperties> = {
  xs: { fontSize: 10, padding: '2px 6px', borderRadius: 4 },
  sm: { fontSize: 11, padding: '3px 8px', borderRadius: 5 },
  md: { fontSize: 12, padding: '4px 10px', borderRadius: 6 },
}

export default function Badge({ children, tone = 'neutral', size = 'sm', style }: BadgeProps) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        fontWeight: 600,
        letterSpacing: '0.02em',
        whiteSpace: 'nowrap',
        ...toneStyles[tone],
        ...sizeStyles[size],
        ...style,
      }}
    >
      {children}
    </span>
  )
}
