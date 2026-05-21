import type { Talent } from '@/types'
import { fmtNum } from '@/lib/utils'
import Avatar from '@/components/shared/Avatar'
import Badge from '@/components/shared/Badge'
import Sparkline from '@/components/shared/Sparkline'
import Link from 'next/link'

interface TalentBigCardProps {
  talent: Talent
}

export default function TalentBigCard({ talent }: TalentBigCardProps) {
  return (
    <Link
      href={`/talents/${talent.slug}`}
      style={{ textDecoration: 'none', display: 'block' }}
    >
      <div
        className="appcard-hover"
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          padding: 20,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          cursor: 'pointer',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Avatar talent={talent} size={48} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)' }}>
                {talent.name}
              </div>
              {talent.aliases.length > 0 && (
                <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2 }}>
                  {talent.aliases.join(' · ')}
                </div>
              )}
            </div>
          </div>
          <Sparkline seed={talent.slug} width={64} height={28} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          <div style={{ background: 'var(--surface-2)', borderRadius: 8, padding: '10px 12px', textAlign: 'center' }}>
            <div style={{ fontSize: 15, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)' }}>
              {fmtNum(talent.subs)}
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-faint)', marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Subs</div>
          </div>
          <div style={{ background: 'var(--surface-2)', borderRadius: 8, padding: '10px 12px', textAlign: 'center' }}>
            <div style={{ fontSize: 15, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)' }}>
              {fmtNum(talent.views)}
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-faint)', marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Views</div>
          </div>
          <div style={{ background: 'var(--surface-2)', borderRadius: 8, padding: '10px 12px', textAlign: 'center' }}>
            <div style={{ fontSize: 15, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)' }}>
              {talent.videos}
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-faint)', marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Videos</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Badge tone={talent.growth >= 10 ? 'green' : talent.growth >= 5 ? 'green' : 'neutral'} size="xs">
            +{talent.growth}% / mo
          </Badge>
          <span style={{ fontSize: 11, color: 'var(--text-faint)' }}>synced {talent.last_synced_at}</span>
        </div>
      </div>
    </Link>
  )
}
