import type { Partner, Talent } from '@/types'
import { fmtNum } from '@/lib/utils'
import AvatarStack from '@/components/shared/AvatarStack'
import Link from 'next/link'

interface PartnerSpotlightProps {
  partner: Partner
  t1: Talent
  t2: Talent
}

export default function PartnerSpotlight({ partner, t1, t2 }: PartnerSpotlightProps) {
  const total = partner.t1_views + partner.t2_views
  const t1Pct = total > 0 ? (partner.t1_views / total) * 100 : 50
  const t2Pct = 100 - t1Pct

  return (
    <Link href={`/partners/${partner.id}`} style={{ textDecoration: 'none', display: 'block' }}>
      <div
        className="appcard-hover"
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          padding: 20,
          cursor: 'pointer',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <AvatarStack talents={[t1, t2]} size={36} overlap={10} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)' }}>
                {partner.pair_name}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2 }}>
                {partner.videos} collab videos
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 18, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)' }}>
              {fmtNum(partner.combined_views)}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-faint)' }}>combined views</div>
          </div>
        </div>

        <div style={{ marginBottom: 8 }}>
          <div style={{ display: 'flex', borderRadius: 4, overflow: 'hidden', height: 8 }}>
            <div style={{ width: `${t1Pct}%`, background: t1.avatar, transition: 'width 0.3s' }} />
            <div style={{ width: `${t2Pct}%`, background: t2.avatar, transition: 'width 0.3s' }} />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: t1.avatar }} />
            <span style={{ color: 'var(--text-muted)' }}>{t1.name}</span>
            <span style={{ color: 'var(--text-faint)' }}>{fmtNum(partner.t1_views)}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ color: 'var(--text-faint)' }}>{fmtNum(partner.t2_views)}</span>
            <span style={{ color: 'var(--text-muted)' }}>{t2.name}</span>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: t2.avatar }} />
          </div>
        </div>
      </div>
    </Link>
  )
}
