import type { CSSProperties, ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  style?: CSSProperties
  hover?: boolean
  onClick?: () => void
  className?: string
}

export default function Card({ children, style, hover, onClick, className }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`${hover ? 'appcard-hover' : ''} ${className ?? ''}`}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        padding: 20,
        cursor: onClick ? 'pointer' : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  )
}
