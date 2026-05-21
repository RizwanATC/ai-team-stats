'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  HomeIcon, UsersIcon, CalendarIcon, FilmIcon, TrophyIcon,
  SearchIcon, LogoIcon, ThreadsIcon,
} from './Icons'

const NAV_ITEMS = [
  { href: '/',           label: 'Home',      icon: HomeIcon },
  { href: '/talents',    label: 'Talents',   icon: UsersIcon },
  { href: '/seasons',    label: 'Season',    icon: CalendarIcon },
  { href: '/videos',     label: 'Videos',    icon: FilmIcon },
  { href: '/rankings',   label: 'Ranking',   icon: TrophyIcon },
  { href: '/community',  label: 'Community', icon: ThreadsIcon },
]


export function Sidebar() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <aside className="sidebar">
      <div style={{ padding: '20px 16px 12px' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <LogoIcon size={28} />
          <div>
            <div style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 800, fontSize: 15, color: 'var(--text)', lineHeight: 1.1 }}>AI Team</div>
            <div style={{ fontSize: 10, color: 'var(--text-faint)', letterSpacing: '0.06em' }}>STATS</div>
          </div>
        </Link>
      </div>

      <div style={{ padding: '4px 0', flex: 1 }}>
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`sidebar-link ${isActive(href) ? 'sidebar-link-active' : ''}`}
          >
            <Icon size={16} />
            {label}
          </Link>
        ))}
      </div>
    </aside>
  )
}

export function MobileTopBar() {
  return (
    <div className="mobile-topbar">
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
        <LogoIcon size={24} />
        <span style={{ fontFamily: 'Bricolage Grotesque, sans-serif', fontWeight: 800, fontSize: 15, color: 'var(--text)' }}>AI Team</span>
      </Link>
      <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 4 }}>
        <SearchIcon size={20} />
      </button>
    </div>
  )
}

export function MobileBottomNav() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <nav className="mobile-bottomnav">
      <div style={{ display: 'flex', width: '100%' }}>
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`bottom-item ${isActive(href) ? 'bottom-item-active' : ''}`}
          >
            <Icon size={20} />
            <span>{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}
