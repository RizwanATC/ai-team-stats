import type { CSSProperties, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'yellow'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps {
  children?: ReactNode
  variant?: Variant
  size?: Size
  icon?: ReactNode
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  style?: CSSProperties
}

const variantStyles: Record<Variant, CSSProperties> = {
  primary:   { background: 'var(--accent)', color: '#fff', border: '1px solid transparent' },
  secondary: { background: 'var(--surface-2)', color: 'var(--text-muted)', border: '1px solid var(--border)' },
  ghost:     { background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--border)' },
  danger:    { background: 'rgba(255,45,85,0.12)', color: 'var(--accent)', border: '1px solid rgba(255,45,85,0.25)' },
  yellow:    { background: 'rgba(255,204,74,0.14)', color: 'var(--accent-2)', border: '1px solid rgba(255,204,74,0.3)' },
}

const sizeStyles: Record<Size, CSSProperties> = {
  sm: { fontSize: 12, padding: '6px 12px', borderRadius: 7, gap: 6 },
  md: { fontSize: 13.5, padding: '9px 16px', borderRadius: 8, gap: 8 },
  lg: { fontSize: 15, padding: '12px 22px', borderRadius: 10, gap: 10 },
}

export default function Button({
  children, variant = 'secondary', size = 'md', icon, onClick, type = 'button', disabled, style,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        fontWeight: 600,
        fontFamily: 'inherit',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'opacity 0.15s, filter 0.15s',
        whiteSpace: 'nowrap',
        ...variantStyles[variant],
        ...sizeStyles[size],
        ...style,
      }}
    >
      {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
      {children}
    </button>
  )
}
