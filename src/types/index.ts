export interface Talent {
  id: string
  slug: string
  name: string
  aliases: string[]
  status: 'active' | 'inactive' | 'past' | 'guest' | 'hidden'
  avatar: string
  avatar_url?: string
  initials: string
  youtube_url: string
  social: {
    youtube: string
    instagram: string
    tiktok: string
  }
  subs: number
  views: number
  videos: number
  growth: number
  last_synced_at: string
  is_public: boolean
}

export interface Season {
  id: string
  slug: string
  name: string
  status: 'upcoming' | 'active' | 'archived'
  start_date: string
  end_date: string
  description: string
  banner_hue: number
  is_public: boolean
}

export interface Partner {
  id: string
  season_id: string
  t1: string
  t2: string
  pair_name: string
  combined_views: number
  t1_views: number
  t2_views: number
  videos: number
  status: 'active' | 'inactive'
  role: 'boss' | 'talent'
}

export interface Video {
  id: string
  talent_id: string
  title: string
  duration: string
  view_count: number
  like_count: number
  comment_count: number
  published_ago: string
  partner_id: string | null
  season_id: string
  thumbnail: string
  youtube_video_id?: string
  published_at?: string
  is_hidden: boolean
}

export interface SyncLog {
  id: string
  type: 'all' | 'talent' | 'videos' | 'snapshots'
  status: 'success' | 'warning' | 'failed' | 'pending' | 'running'
  message: string
  started: string
  duration: string
}

export interface DashboardStats {
  totalTalents: number
  totalSubs: number
  totalViews: number
  totalVideos: number
  activeSeason: Season | null
  topBySubs: Talent[]
  topByViews: Talent[]
  latestVideos: Video[]
  topPartner: Partner | null
  lastUpdated: string
}
