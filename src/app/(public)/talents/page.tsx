'use client'

import { useTalents } from '@/hooks/useTalents'
import type { TalentSortKey } from '@/hooks/useTalents'
import TalentBigCard from '@/components/public/TalentBigCard'
import TextInput from '@/components/shared/TextInput'
import EmptyState from '@/components/shared/EmptyState'
import Badge from '@/components/shared/Badge'
import { SearchIcon, UsersIcon } from '@/components/shared/Icons'

const SORT_OPTIONS: { key: TalentSortKey; label: string }[] = [
  { key: 'subs',   label: 'Subscribers' },
  { key: 'views',  label: 'Views' },
  { key: 'videos', label: 'Videos' },
  { key: 'growth', label: 'Growth' },
  { key: 'name',   label: 'A–Z' },
]

const STATUS_OPTIONS = [
  { value: 'all',    label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'past',   label: 'Past' },
  { value: 'guest',  label: 'Guest' },
]

export default function TalentsPage() {
  const { query, setQuery, sort, setSort, statusFilter, setStatusFilter, filtered } = useTalents()

  return (
    <div className="page">
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <Badge tone="red" size="xs">Talent Roster</Badge>
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)', margin: 0 }}>
          All Talents
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 6 }}>
          {filtered.length} creator{filtered.length !== 1 ? 's' : ''} found
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <TextInput
          value={query}
          onChange={setQuery}
          placeholder="Search by name or alias…"
          icon={<SearchIcon size={15} />}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 4, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 3 }}>
            {SORT_OPTIONS.map(opt => (
              <button
                key={opt.key}
                onClick={() => setSort(opt.key)}
                style={{
                  padding: '5px 12px',
                  borderRadius: 6,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: 'none',
                  fontFamily: 'inherit',
                  background: sort === opt.key ? 'var(--accent)' : 'transparent',
                  color: sort === opt.key ? '#fff' : 'var(--text-muted)',
                  transition: 'background 0.15s',
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 6 }}>
            {STATUS_OPTIONS.map(opt => (
              <button
                key={opt.value}
                onClick={() => setStatusFilter(opt.value)}
                style={{
                  padding: '5px 12px',
                  borderRadius: 20,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: '1px solid',
                  fontFamily: 'inherit',
                  background: statusFilter === opt.value ? 'var(--accent-soft)' : 'transparent',
                  color: statusFilter === opt.value ? 'var(--accent)' : 'var(--text-faint)',
                  borderColor: statusFilter === opt.value ? 'rgba(255,45,85,0.3)' : 'var(--border)',
                  transition: 'all 0.15s',
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<UsersIcon size={32} />}
          title="No talents found"
          sub="Try adjusting your search or filters."
          action={{ label: 'Clear search', onClick: () => { setQuery(''); setStatusFilter('all') } }}
        />
      ) : (
        <div className="talent-grid">
          {filtered.map(talent => (
            <TalentBigCard key={talent.id} talent={talent} />
          ))}
        </div>
      )}
    </div>
  )
}
