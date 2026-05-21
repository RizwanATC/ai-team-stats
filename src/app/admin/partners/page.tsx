'use client'

import { useState } from 'react'
import { PARTNERS, TALENTS, SEASONS } from '@/lib/data/mock'
import { fmtNum } from '@/lib/utils'
import AdminPageHead from '@/components/admin/AdminPageHead'
import AvatarStack from '@/components/shared/AvatarStack'
import Badge from '@/components/shared/Badge'
import Button from '@/components/shared/Button'
import { PlusIcon, EditIcon, XIcon } from '@/components/shared/Icons'

export default function AdminPartnersPage() {
  const [showCreate, setShowCreate] = useState(false)
  const [newSeason, setNewSeason] = useState(SEASONS[0]?.id ?? '')
  const [newPairName, setNewPairName] = useState('')
  const [newT1, setNewT1] = useState(TALENTS[0]?.slug ?? '')
  const [newT2, setNewT2] = useState(TALENTS[1]?.slug ?? '')

  const selectStyle: React.CSSProperties = {
    background: 'var(--surface-2)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    padding: '8px 12px',
    color: 'var(--text)',
    fontSize: 13,
    outline: 'none',
    fontFamily: 'inherit',
    cursor: 'pointer',
    width: '100%',
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <AdminPageHead
        title="Partner Duos"
        subtitle="Manage collab pairings per season."
        action={
          <Button variant="primary" size="md" icon={<PlusIcon size={14} />} onClick={() => setShowCreate(v => !v)}>
            Create duo
          </Button>
        }
      />

      {showCreate && (
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border-strong)', borderRadius: 12, padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text)' }}>Create New Duo</div>
            <button onClick={() => setShowCreate(false)} style={{ background: 'none', border: 'none', color: 'var(--text-faint)', cursor: 'pointer' }}>
              <XIcon size={18} />
            </button>
          </div>
          <div className="form-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)' }}>Season</label>
              <select value={newSeason} onChange={e => setNewSeason(e.target.value)} style={selectStyle}>
                {SEASONS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)' }}>Pair Display Name</label>
              <input
                value={newPairName}
                onChange={e => setNewPairName(e.target.value)}
                placeholder="e.g. Aina + Harzan"
                style={{ ...selectStyle, cursor: 'text' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)' }}>Talent A</label>
              <select value={newT1} onChange={e => setNewT1(e.target.value)} style={selectStyle}>
                {TALENTS.map(t => <option key={t.id} value={t.slug}>{t.name}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)' }}>Talent B</label>
              <select value={newT2} onChange={e => setNewT2(e.target.value)} style={selectStyle}>
                {TALENTS.map(t => <option key={t.id} value={t.slug}>{t.name}</option>)}
              </select>
            </div>
          </div>
          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <Button variant="ghost" size="sm" onClick={() => setShowCreate(false)}>Cancel</Button>
            <Button variant="primary" size="sm">Create duo</Button>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {PARTNERS.map((partner, i) => {
          const t1 = TALENTS.find(t => t.slug === partner.t1)
          const t2 = TALENTS.find(t => t.slug === partner.t2)
          if (!t1 || !t2) return null

          return (
            <div
              key={partner.id}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
              }}
            >
              <div style={{ fontSize: 12, color: 'var(--text-faint)', fontFamily: 'JetBrains Mono, monospace', width: 20, flexShrink: 0 }}>{i + 1}</div>
              <AvatarStack talents={[t1, t2]} size={34} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text)' }}>{partner.pair_name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 2 }}>
                  {partner.videos} videos · {fmtNum(partner.combined_views)} views · Season {partner.season_id.replace('s', '')}
                </div>
              </div>
              <Badge tone={partner.status === 'active' ? 'green' : 'neutral'} size="xs">{partner.status}</Badge>
              <Button variant="ghost" size="sm" icon={<EditIcon size={13} />}>Edit</Button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
