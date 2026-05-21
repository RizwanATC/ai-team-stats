'use client'

import { useDashboard } from '@/hooks/useDashboard'
import { FEATURED_TALENT, TALENTS } from '@/lib/data/mock'
import { fmtNum } from '@/lib/utils'
import FeaturedHero from '@/components/public/FeaturedHero'
import TalentCard from '@/components/public/TalentCard'
import VideoCarousel from '@/components/public/VideoCarousel'
import PartnerSpotlight from '@/components/public/PartnerSpotlight'
import SectionHeader from '@/components/shared/SectionHeader'
import Badge from '@/components/shared/Badge'
import { UsersIcon, TrophyIcon, FilmIcon, CalendarIcon, BoltIcon, ArrowIcon, ThreadsIcon } from '@/components/shared/Icons'
import Link from 'next/link'

export default function HomePage() {
  const stats = useDashboard()

  const topPartnerT1 = stats.topPartner ? TALENTS.find(t => t.slug === stats.topPartner!.t1) : null
  const topPartnerT2 = stats.topPartner ? TALENTS.find(t => t.slug === stats.topPartner!.t2) : null

  return (
    <div className="page">
      <div>
        <SectionHeader
          title="Recent Videos"
          eyebrow="Content"
          action={<Link href="/videos" style={{ fontSize: 12, color: 'var(--text-faint)' }}>See all</Link>}
        />
        <VideoCarousel videos={stats.latestVideos} talents={TALENTS} />
      </div>

      <FeaturedHero talent={FEATURED_TALENT} />

      {stats.activeSeason && (
        <div
          style={{
            background: `linear-gradient(135deg, oklch(0.22 0.12 ${stats.activeSeason.banner_hue}) 0%, var(--surface) 70%)`,
            border: '1px solid var(--border)',
            borderRadius: 12,
            padding: '20px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: `oklch(0.55 0.20 ${stats.activeSeason.banner_hue})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CalendarIcon size={18} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                <span style={{ fontWeight: 700, fontSize: 15, fontFamily: 'Bricolage Grotesque, sans-serif', color: 'var(--text)' }}>
                  {stats.activeSeason.name}
                </span>
                <Badge tone="green" size="xs">Active</Badge>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0 }}>{stats.activeSeason.description}</p>
            </div>
          </div>
          <Link href={`/seasons/${stats.activeSeason.slug}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-muted)', cursor: 'pointer' }}>
              View season <ArrowIcon size={14} />
            </div>
          </Link>
        </div>
      )}

      <div className="split-2">
        <div>
          <SectionHeader title="Top by Subscribers" eyebrow="Rankings" action={<Link href="/rankings" style={{ fontSize: 12, color: 'var(--text-faint)' }}>See all</Link>} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {stats.topBySubs.map((t, i) => (
              <TalentCard key={t.id} talent={t} rank={i + 1} />
            ))}
          </div>
        </div>
        <div>
          <SectionHeader title="Top by Views" eyebrow="Rankings" action={<Link href="/rankings" style={{ fontSize: 12, color: 'var(--text-faint)' }}>See all</Link>} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {stats.topByViews.map((t, i) => (
              <TalentCard key={t.id} talent={t} rank={i + 1} />
            ))}
          </div>
        </div>
      </div>

      {stats.topPartner && topPartnerT1 && topPartnerT2 && (
        <div>
          <SectionHeader
            title="Top Partner Duo"
            eyebrow="Collaboration"
            action={<Link href="/seasons/s2026" style={{ fontSize: 12, color: 'var(--text-faint)' }}>Season duos</Link>}
          />
          <PartnerSpotlight partner={stats.topPartner} t1={topPartnerT1} t2={topPartnerT2} />
        </div>
      )}

      <div>
        <SectionHeader title="Quick Navigation" />
        <div className="quick-nav">
          {[
            { href: '/talents',  icon: <UsersIcon size={20} />,   label: 'All Talents',  sub: `${stats.totalTalents} creators` },
            { href: '/seasons',  icon: <CalendarIcon size={20} />, label: 'Seasons',      sub: '3 seasons' },
            { href: '/videos',   icon: <FilmIcon size={20} />,     label: 'Videos',       sub: `${fmtNum(stats.totalVideos)} published` },
            { href: '/rankings', icon: <TrophyIcon size={16} />,   label: 'Rankings',     sub: 'Leaderboards' },
            { href: '/partners/p8',  icon: <BoltIcon size={20} />,    label: 'Top Duo',      sub: 'Syafie + Kanda' },
            { href: '/community',   icon: <ThreadsIcon size={20} />, label: 'Community',    sub: '#AITEAM on Threads' },
          ].map(item => (
            <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }}>
              <div
                className="appcard-hover"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  cursor: 'pointer',
                }}
              >
                <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text)' }}>{item.label}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 2 }}>{item.sub}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <span style={{ fontSize: 12, color: 'var(--text-faint)' }}>
          Last updated: {stats.lastUpdated}
        </span>
        <span style={{ fontSize: 12, color: 'var(--text-faint)' }}>
          Statistics are synced automatically every 6 hours. Fan-made tracker — not affiliated with AI Team.
        </span>
      </div>
    </div>
  )
}
