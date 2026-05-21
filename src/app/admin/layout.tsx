'use client'

import { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  HomeIcon, UsersIcon, CalendarIcon, FilmIcon,
  RefreshIcon, LogoIcon, ShieldIcon, PartnerIcon,
} from '@/components/shared/Icons'

const ADMIN_NAV = [
  { href: '/admin',          label: 'Overview', icon: HomeIcon },
  { href: '/admin/talents',  label: 'Talents',  icon: UsersIcon },
  { href: '/admin/seasons',  label: 'Seasons',  icon: CalendarIcon },
  { href: '/admin/partners', label: 'Duos',     icon: PartnerIcon },
  { href: '/admin/videos',   label: 'Videos',   icon: FilmIcon },
  { href: '/admin/sync',     label: 'Sync',     icon: RefreshIcon },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    const v = localStorage.getItem('adminLoggedIn') === 'true'
    setIsLoggedIn(v)
    setChecked(true)
    if (!v && pathname !== '/admin/login') {
      router.push('/admin/login')
    }
  }, [pathname, router])

  if (!checked) return null

  if (!isLoggedIn && pathname !== '/admin/login') return null

  if (pathname === '/admin/login') {
    return <>{children}</>
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside
        style={{
          width: 220,
          minWidth: 220,
          background: 'var(--bg-elev)',
          borderRight: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflowY: 'auto',
          flexShrink: 0,
        }}
      >
        <div style={{ padding: '20px 16px 12px' }}>
          <Link href="/admin" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <LogoIcon size={28} />
            <div>
              <div style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 800, fontSize: 15, color: 'var(--text)', lineHeight: 1.1 }}>AI Team</div>
              <div style={{ fontSize: 10, color: 'var(--accent)', letterSpacing: '0.06em', fontWeight: 700 }}>ADMIN</div>
            </div>
          </Link>
        </div>

        <div style={{ padding: '4px 0', flex: 1 }}>
          <div style={{ padding: '4px 16px 8px', fontSize: 10, fontWeight: 700, color: 'var(--text-faint)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Management
          </div>
          {ADMIN_NAV.map(({ href, label, icon: Icon }) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                className={`sidebar-link ${active ? 'sidebar-link-active' : ''}`}
              >
                <Icon size={16} />
                {label}
              </Link>
            )
          })}
        </div>

        <div style={{ padding: '12px 8px 20px', borderTop: '1px solid var(--border)' }}>
          <button
            onClick={() => {
              localStorage.removeItem('adminLoggedIn')
              router.push('/admin/login')
            }}
            className="sidebar-link"
            style={{ width: '100%', cursor: 'pointer', border: 'none', background: 'none', textAlign: 'left' }}
          >
            <ShieldIcon size={16} />
            Sign out
          </button>
          <Link href="/" className="sidebar-link" style={{ marginTop: 4 }}>
            <HomeIcon size={16} />
            Public site
          </Link>
        </div>
      </aside>

      <main style={{ flex: 1, minWidth: 0 }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px 80px' }}>
          {children}
        </div>
      </main>
    </div>
  )
}
