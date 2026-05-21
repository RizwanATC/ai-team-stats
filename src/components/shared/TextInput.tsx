import type { ReactNode, CSSProperties } from 'react'

interface TextInputProps {
  value: string
  onChange: (v: string) => void
  placeholder?: string
  icon?: ReactNode
  type?: string
  style?: CSSProperties
  disabled?: boolean
  label?: string
}

export default function TextInput({ value, onChange, placeholder, icon, type = 'text', style, disabled, label }: TextInputProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {label && <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.04em' }}>{label}</label>}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {icon && (
          <span style={{
            position: 'absolute',
            left: 12,
            color: 'var(--text-faint)',
            display: 'flex',
            alignItems: 'center',
            pointerEvents: 'none',
          }}>
            {icon}
          </span>
        )}
        <input
          type={type}
          value={value}
          disabled={disabled}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          style={{
            width: '100%',
            background: 'var(--surface-2)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: icon ? '9px 12px 9px 38px' : '9px 12px',
            color: 'var(--text)',
            fontSize: 13.5,
            outline: 'none',
            transition: 'border-color 0.15s',
            opacity: disabled ? 0.5 : 1,
            ...style,
          }}
          onFocus={e => { e.target.style.borderColor = 'var(--border-strong)' }}
          onBlur={e => { e.target.style.borderColor = 'var(--border)' }}
        />
      </div>
    </div>
  )
}
