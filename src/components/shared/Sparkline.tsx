'use client'

interface SparklineProps {
  seed: string
  color?: string
  width?: number
  height?: number
}

function pseudoRandom(seed: string, count: number): number[] {
  let h = 0
  for (let i = 0; i < seed.length; i++) h = ((h * 31 + seed.charCodeAt(i)) >>> 0)
  const values: number[] = []
  let cur = 50
  for (let i = 0; i < count; i++) {
    h = ((h * 1664525 + 1013904223) >>> 0)
    const delta = ((h % 21) - 10)
    cur = Math.max(5, Math.min(95, cur + delta))
    values.push(cur)
  }
  return values
}

export default function Sparkline({ seed, color = 'var(--accent)', width = 80, height = 32 }: SparklineProps) {
  const values = pseudoRandom(seed, 12)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1

  const points = values.map((v, i) => {
    const x = (i / (values.length - 1)) * width
    const y = height - ((v - min) / range) * height
    return `${x},${y}`
  }).join(' ')

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
      <polyline
        points={points}
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}

interface BigSparklineProps {
  seed: string
  color?: string
  width?: number
  height?: number
}

export function BigSparkline({ seed, color = 'var(--accent)', width = 600, height = 120 }: BigSparklineProps) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const values = pseudoRandom(seed, 12)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1
  const pad = { left: 8, right: 8, top: 12, bottom: 28 }
  const innerW = width - pad.left - pad.right
  const innerH = height - pad.top - pad.bottom

  const pts = values.map((v, i) => {
    const x = pad.left + (i / (values.length - 1)) * innerW
    const y = pad.top + innerH - ((v - min) / range) * innerH
    return { x, y }
  })

  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ')
  const areaPath = `${linePath} L${pts[pts.length - 1].x},${pad.top + innerH} L${pts[0].x},${pad.top + innerH} Z`

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} fill="none" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={`grad-${seed.slice(0, 6)}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#grad-${seed.slice(0, 6)})`} />
      <path d={linePath} stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p, i) => (
        <text
          key={i}
          x={p.x}
          y={height - 6}
          textAnchor="middle"
          fontSize={9}
          fill="var(--text-faint)"
          fontFamily="Geist, sans-serif"
        >
          {months[i]}
        </text>
      ))}
    </svg>
  )
}
