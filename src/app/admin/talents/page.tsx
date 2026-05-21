'use client'

import { useState } from 'react'
import { TALENTS } from '@/lib/data/mock'
import { fmtNum } from '@/lib/utils'
import AdminPageHead from '@/components/admin/AdminPageHead'
import EditTalentDrawer from '@/components/admin/EditTalentDrawer'
import Avatar from '@/components/shared/Avatar'
import Badge from '@/components/shared/Badge'
import Button from '@/components/shared/Button'
import TextInput from '@/components/shared/TextInput'
import type { Talent } from '@/types'
import { SearchIcon, RefreshIcon, EditIcon } from '@/components/shared/Icons'

const STATUS_TONE: Record<string, 'green' | 'neutral' | 'yellow' | 'red'> = {
  active:   'green',
  inactive: 'neutral',
  past:     'neutral',
  guest:    'yellow',
  hidden:   'red',
}

export default function AdminTalentsPage() {
  const [query, setQuery] = useState('')
  const [editTalent, setEditTalent] = useState<Talent | null>(null)

  const filtered = TALENTS.filter(t =>
    query === '' ||
    t.name.toLowerCase().includes(query.toLowerCase()) ||
    t.slug.includes(query.toLowerCase())
  )

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <AdminPageHead
          title="Talents"
          subtitle={`${TALENTS.length} creators in the roster.`}
          action={
            <Button variant="secondary" size="md" icon={<RefreshIcon size={14} />}>
              Sync all
            </Button>
          }
        />

        <TextInput
          value={query}
          onChange={setQuery}
          placeholder="Search talents…"
          icon={<SearchIcon size={15} />}
        />

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
          <div className="admin-table-head" style={{ padding: '10px 18px', borderBottom: '1px solid var(--border)', background: 'var(--surface-2)' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>#</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Talent</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Handle</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Subs</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Views</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Status</div>
            <div />
          </div>

          {filtered.map((talent, i) => (
            <div
              key={talent.id}
              className="admin-table-row"
              style={{
                padding: '12px 18px',
                borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none',
                cursor: 'pointer',
              }}
              onClick={() => setEditTalent(talent)}
            >
              <div style={{ fontSize: 12, color: 'var(--text-faint)', fontFamily: 'JetBrains Mono, monospace' }}>{i + 1}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                <Avatar talent={talent} size={28} />
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{talent.name}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-faint)', fontFamily: 'JetBrains Mono, monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                @{talent.slug}
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{fmtNum(talent.subs)}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{fmtNum(talent.views)}</div>
              <div>
                <Badge tone={STATUS_TONE[talent.status] ?? 'neutral'} size="xs">{talent.status}</Badge>
              </div>
              <div>
                <button
                  onClick={e => { e.stopPropagation(); setEditTalent(talent) }}
                  style={{ background: 'none', border: 'none', color: 'var(--text-faint)', cursor: 'pointer', padding: 4 }}
                >
                  <EditIcon size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <EditTalentDrawer talent={editTalent} onClose={() => setEditTalent(null)} />
    </>
  )
}
