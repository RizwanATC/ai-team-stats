import { TALENTS, SEASONS, PARTNERS, TALENT_PARTNERS, VIDEOS } from '@/lib/data/mock'
import type { Talent, Season, Partner, Video } from '@/types'

export function getTalent(slug: string): Talent | undefined {
  return TALENTS.find(t => t.slug === slug)
}

export function getPartner(id: string): Partner | undefined {
  return PARTNERS.find(p => p.id === id)
}

export function getSeason(slug: string): Season | undefined {
  return SEASONS.find(s => s.slug === slug)
}

export function videosByTalent(slug: string): Video[] {
  return VIDEOS.filter(v => v.talent_id === slug)
}

export function partnersByTalent(slug: string): Partner[] {
  return TALENT_PARTNERS.filter(p => p.t1 === slug || p.t2 === slug)
}

export function getPartnerCombinedViews(partnerId: string): number {
  const partner = getPartner(partnerId)
  return partner ? partner.combined_views : 0
}
