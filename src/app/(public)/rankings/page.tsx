'use client'

import { useRankings } from '@/hooks/useRankings'
import type { RankingType } from '@/hooks/useRankings'
import type { Talent } from '@/types'
import { fmtNum } from '@/lib/utils'
import Avatar from '@/components/shared/Avatar'
import TalentCard from '@/components/public/TalentCard'
import Badge from '@/components/shared/Badge'
import Link from 'next/link'

const TYPE_OPTIONS: { key: RankingType; label: string }[] = [
  { key: 'subs',   label: 'Subscribers' },
  { key: 'views',  label: 'Views' },
  { key: 'videos', label: 'Videos' },
  { key: 'growth', label: 'Growth' },
]

function getValue(talent: Talent, type: RankingType): string {
  if (type === 'subs')   return fmtNum(talent.subs)
  if (type === 'views')  return fmtNum(talent.views)
  if (type === 'videos') return String(talent.videos)
  if (type === 'growth') return `+${talent.growth}%`
  return ''
}

export default function RankingsPage() {
  const { type, setType, sortedTalents } = useRankings()

  const top3 = sortedTalents.slice(0, 3)
  const rest = sortedTalents.slice(3)

  const podiumOrder = top3.length >= 3 ? [top3[1], top3[0], top3[2]] : top3

  return (
    <div className="page">
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <Badge tone="red" size="xs">Leaderboard</Badge>
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', margin: 0 }}>
          Rankings
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 6 }}>
          Top performers across all metrics
        </p>
      </div>

      <div style={{ display: 'flex', gap: 4, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 3, width: 'fit-content' }}>
        {TYPE_OPTIONS.map(opt => (
          <button
            key={opt.key}
            onClick={() => setType(opt.key)}
            style={{
              padding: '7px 16px',
              borderRadius: 6,
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              border: 'none',
              fontFamily: 'inherit',
              background: type === opt.key ? 'var(--accent)' : 'transparent',
              color: type === opt.key ? '#fff' : 'var(--text-muted)',
              transition: 'background 0.15s',
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {top3.length >= 3 && (
        <div
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 12,
            padding: '32px 24px 20px',
          }}
        >
          <div className="podium" style={{ gap: 16 }}>
            {podiumOrder.map((talent, visIndex) => {
              const rank = top3.indexOf(talent) + 1
              const heights = [80, 100, 60]
              const barH = heights[visIndex]
              const medalColors = ['#C0C0C0', '#FFD700', '#CD7F32']
              const medalColor = rank === 1 ? medalColors[1] : rank === 2 ? medalColors[0] : medalColors[2]

              return (
                <div className="podium-col" key={talent.id} style={{ flex: 1, maxWidth: 160 }}>
                  <Link href={`/talents/${talent.slug}`} style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                    <div style={{ position: 'relative' }}>
                      <Avatar talent={talent} size={rank === 1 ? 64 : 52} ring ringColor={medalColor} />
                      <div style={{ position: 'absolute', top: -6, right: -6, width: 20, height: 20, borderRadius: '50%', background: medalColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800, color: '#000' }}>
                        {rank}
                      </div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--text)', fontFamily: 'Bricolage Grotesque, sans-serif' }}>{talent.name}</div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--accent)', marginTop: 2 }}>{getValue(talent, type)}</div>
                    </div>
                  </Link>
                  <div
                    style={{
                      width: '100%',
                      height: barH,
                      background: rank === 1
                        ? `linear-gradient(to top, oklch(0.55 0.20 45), oklch(0.70 0.18 50))`
                        : rank === 2
                        ? `linear-gradient(to top, oklch(0.50 0.10 220), oklch(0.65 0.08 220))`
                        : `linear-gradient(to top, oklch(0.50 0.12 30), oklch(0.62 0.10 35))`,
                      borderRadius: '6px 6px 0 0',
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'center',
                      paddingTop: 6,
                    }}
                  >
                    <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.7)' }}>{rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉'}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-faint)', marginBottom: 10, paddingLeft: 4 }}>
          Positions 4–{sortedTalents.length}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {rest.map((talent, i) => (
            <TalentCard key={talent.id} talent={talent} rank={i + 4} />
          ))}
        </div>
      </div>
    </div>
  )
}
