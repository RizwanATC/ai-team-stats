import type { Talent } from '@/types'
import { fmtNum } from '@/lib/utils'
import Avatar from '@/components/shared/Avatar'
import Link from 'next/link'

interface TalentCardProps {
  talent: Talent
  rank?: number
}

export default function TalentCard({ talent, rank }: TalentCardProps) {
  return (
    <Link href={`/talents/${talent.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
      <div
        className="appcard-hover"
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 10,
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          cursor: 'pointer',
        }}
      >
        {rank !== undefined && (
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 6,
              background: rank <= 3 ? 'var(--accent-soft)' : 'var(--surface-2)',
              color: rank <= 3 ? 'var(--accent)' : 'var(--text-faint)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 12,
              fontWeight: 700,
              fontFamily: 'Bricolage Grotesque, sans-serif',
              flexShrink: 0,
            }}
          >
            {rank}
          </div>
        )}
        <Avatar talent={talent} size={36} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {talent.name}
          </div>
          {talent.aliases.length > 0 && (
            <div style={{ fontSize: 11, color: 'var(--text-faint)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {talent.aliases[0]}
            </div>
          )}
        </div>
        <div style={{ display: 'flex', gap: 16, flexShrink: 0 }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{fmtNum(talent.subs)}</div>
            <div style={{ fontSize: 10, color: 'var(--text-faint)' }}>subs</div>
          </div>
          <div style={{ textAlign: 'right' }} className="hide-mobile">
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{fmtNum(talent.views)}</div>
            <div style={{ fontSize: 10, color: 'var(--text-faint)' }}>views</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: talent.growth >= 5 ? 'var(--green)' : 'var(--text-muted)' }}>
              +{talent.growth}%
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-faint)' }}>growth</div>
          </div>
        </div>
      </div>
    </Link>
  )
}
