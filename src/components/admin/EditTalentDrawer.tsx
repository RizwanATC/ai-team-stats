'use client'

import { useState, useEffect } from 'react'
import type { Talent } from '@/types'
import Avatar from '@/components/shared/Avatar'
import Button from '@/components/shared/Button'
import TextInput from '@/components/shared/TextInput'
import { XIcon, RefreshIcon, TrashIcon } from '@/components/shared/Icons'

interface EditTalentDrawerProps {
  talent: Talent | null
  onClose: () => void
}

export default function EditTalentDrawer({ talent, onClose }: EditTalentDrawerProps) {
  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [aliases, setAliases] = useState('')
  const [youtubeUrl, setYoutubeUrl] = useState('')
  const [instagram, setInstagram] = useState('')
  const [tiktok, setTiktok] = useState('')
  const [status, setStatus] = useState<Talent['status']>('active')

  useEffect(() => {
    if (talent) {
      setName(talent.name)
      setSlug(talent.slug)
      setAliases(talent.aliases.join(', '))
      setYoutubeUrl(talent.youtube_url)
      setInstagram(talent.social.instagram)
      setTiktok(talent.social.tiktok)
      setStatus(talent.status)
    }
  }, [talent])

  if (!talent) return null

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.5)',
          zIndex: 200,
          backdropFilter: 'blur(2px)',
        }}
      />
      <div
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: 420,
          maxWidth: '95vw',
          background: 'var(--bg-elev)',
          borderLeft: '1px solid var(--border)',
          zIndex: 201,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Avatar talent={talent} size={36} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text)' }}>{talent.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-faint)' }}>Edit talent profile</div>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: 'var(--text-faint)', cursor: 'pointer', padding: 4 }}
          >
            <XIcon size={20} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <TextInput label="Display Name" value={name} onChange={setName} />
          <TextInput label="Slug" value={slug} onChange={setSlug} />
          <TextInput label="Aliases (comma-separated)" value={aliases} onChange={setAliases} placeholder="e.g. AI, Alieff" />
          <TextInput label="YouTube URL" value={youtubeUrl} onChange={setYoutubeUrl} />
          <TextInput label="Instagram URL" value={instagram} onChange={setInstagram} />
          <TextInput label="TikTok URL" value={tiktok} onChange={setTiktok} />

          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8, letterSpacing: '0.04em' }}>Status</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {(['active', 'inactive', 'past', 'guest', 'hidden'] as Talent['status'][]).map(s => (
                <button
                  key={s}
                  onClick={() => setStatus(s)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 6,
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: '1px solid',
                    fontFamily: 'inherit',
                    background: status === s ? 'var(--accent-soft)' : 'var(--surface-2)',
                    color: status === s ? 'var(--accent)' : 'var(--text-muted)',
                    borderColor: status === s ? 'rgba(255,45,85,0.3)' : 'var(--border)',
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border)', display: 'flex', gap: 8 }}>
          <Button variant="danger" size="sm" icon={<TrashIcon size={14} />}>Archive</Button>
          <Button variant="secondary" size="sm" icon={<RefreshIcon size={14} />}>Sync now</Button>
          <div style={{ flex: 1 }} />
          <Button variant="ghost" size="sm" onClick={onClose}>Cancel</Button>
          <Button variant="primary" size="sm">Save changes</Button>
        </div>
      </div>
    </>
  )
}
