'use client'

import { ThreadsIcon } from '@/components/shared/Icons'

export default function CommunityPage() {
  return (
    <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
      <div style={{ textAlign: 'center', maxWidth: 400 }}>
        <div style={{
          width: 72, height: 72, borderRadius: 18,
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--text-faint)',
          margin: '0 auto 24px',
        }}>
          <span style={{ fontSize: 36 }}>🚧</span>
        </div>
        <h1 style={{
          fontFamily: 'Bricolage Grotesque, sans-serif',
          fontWeight: 800, fontSize: 24,
          color: 'var(--text)', marginBottom: 10,
        }}>
          Under Construction
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.6 }}>
          The Community page is coming soon. We&apos;re working on bringing the #AITEAM Threads feed here.
        </p>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          marginTop: 24, fontSize: 12, color: 'var(--text-faint)',
        }}>
          <ThreadsIcon size={13} />
          #AITEAM on Threads — coming soon
        </div>
      </div>
    </div>
  )
}
