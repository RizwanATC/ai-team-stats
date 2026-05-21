import type { Talent, Season, Partner, Video, SyncLog } from '@/types'
import { AVATAR_URLS, CACHED_VIDEOS } from './youtube-cache'

function hue(str: string): number {
  let h = 0
  for (let i = 0; i < str.length; i++) h = ((h * 31 + str.charCodeAt(i)) >>> 0)
  return h % 360
}

function avatarGradient(name: string): string {
  const h = hue(name)
  const h2 = (h + 40) % 360
  return `linear-gradient(135deg, oklch(0.72 0.18 ${h}), oklch(0.55 0.20 ${h2}))`
}

function thumbGradient(seed: string): string {
  const h = hue(seed)
  const h2 = (h + 60) % 360
  return `linear-gradient(135deg, oklch(0.55 0.22 ${h}), oklch(0.30 0.18 ${h2}))`
}

const TALENT_DEFS: [string, string, string[], 'active' | 'past' | 'guest'][] = [
  // Boss pair
  ['alieff-irfan', 'Alieff Irfan', ['AI', 'Alieff'], 'active'],
  ['bella',        'Bella',        [],                'active'],
  // Talent pairs
  ['daus-batjo',   'Daus Batjo',   ['Daus'],          'active'],
  ['aiman',        'Aiman',        [],                'active'],
  ['najla',        'Najla',        [],                'active'],
  ['harzan',       'Harzan',       [],                'active'],
  ['harry',        'Harry',        [],                'active'],
  ['irfan-danial', 'Irfan Danial', ['Irfan'],         'active'],
  ['nuar',         'Nuar',         [],                'active'],
  ['ehin',         'Ehin',         [],                'active'],
  ['aina',         'Aina',         [],                'active'],
  ['piqa',         'Piqa',         [],                'active'],
  ['fae',          'Fae',          [],                'active'],
  ['una',          'Una',          [],                'active'],
  ['malkodok',     'Malkodok',     [],                'active'],
  ['amrie',        'Amrie',        [],                'active'],
  ['syahmie',      'Syahmie',      ['Syafie'],        'active'],
  ['kanda',        'Kanda',        ['Kekanda'],       'active'],
  ['rina',         'Rina',         [],                'active'],
  ['sofie',        'Sofie',        [],                'active'],
  ['asslah',       'Asslah',       ['Aslah'],         'active'],
  ['aisyah',       'Aisyah',       [],                'active'],
  ['capik',        'Capik',        [],                'active'],
  ['riev',         'Riev',         ['Airiev'],        'active'],
]

const YOUTUBE_HANDLES: Record<string, string> = {
  'alieff-irfan': '@TheAlieffIrfan',
  'bella':        '@bellestrelle4280',
  'daus-batjo':   '@DausBatjo',
  'aiman':        '@AIaimanjunaidi',
  'najla':        '@ainajlazulaikhaa',
  'harzan':       '@harszansamat',
  'harry':        '@HarryAzrul',
  'irfan-danial': '@AI.Irfndnil',
  'nuar':         '@AiNuarSejarah',
  'ehin':         '@AI_Ehin',
  'aina':         '@nurulaiina.a',
  'piqa':         '@ai_piqa',
  'fae':          '@AiFaeqah',
  'una':          '@AiUnalou',
  'malkodok':     '@Malkodokk',
  'amrie':        '@amriewhatcumei',
  'syahmie':      '@aisyahmie',
  'kanda':        '@aikekanda',
  'rina':         '@sitihazarina',
  'sofie':        '@aisofies',
  'asslah':       '@Ai_asslah',
  'aisyah':       '@Ai.aisyahrudyy',
  'capik':        '@syafiqjohari99',
  'riev':         '@rievwafa',
}

const STAT_TABLE: Record<string, { subs: number; views: number; videos: number; growth: number }> = {
  'alieff-irfan': { subs: 6490000, views: 2565972923, videos: 1634, growth: 4.2 },
  'bella':        { subs: 1490000,       views: 209037966,           videos: 390,    growth: 0   },
  'daus-batjo':   { subs: 237000,  views: 5083203,     videos: 29,   growth: 0   },
  'aiman':        { subs: 296000,       views: 21403867,           videos: 225,    growth: 0   },
  'najla':        { subs: 71400,   views: 1433612,     videos: 23,   growth: 11.2 },
  'harzan':       { subs: 64800,   views: 679730,      videos: 5,    growth: 3.4 },
  'harry':        { subs: 463000,  views: 35137066,    videos: 171,  growth: 1.8 },
  'irfan-danial': { subs: 314000,  views: 18517891,    videos: 175,  growth: 8.3 },
  'nuar':         { subs: 283000,  views: 10281615,    videos: 29,   growth: 2.1 },
  'ehin':         { subs: 284000,  views: 11721505,    videos: 82,   growth: 5.2 },
  'aina':         { subs: 239000,  views: 7849271,     videos: 31,   growth: 6.1 },
  'piqa':         { subs: 59400,   views: 1330615,     videos: 9,    growth: 14.3 },
  'fae':          { subs: 320000,  views: 18146095,    videos: 133,  growth: 5.3 },
  'una':          { subs: 388000,  views: 37070839,    videos: 192,  growth: 4.1 },
  'malkodok':     { subs: 286000,  views: 10362778,    videos: 37,   growth: 12.7 },
  'amrie':        { subs: 127000,  views: 3242319,     videos: 45,   growth: 2.7 },
  'syahmie':      { subs: 627000,  views: 68373432,    videos: 386,  growth: 5.6 },
  'kanda':        { subs: 873000,  views: 139899750,   videos: 493,  growth: 3.8 },
  'rina':         { subs: 482000,  views: 30001975,    videos: 115,  growth: 3.1 },
  'sofie':        { subs: 209000,  views: 10564421,    videos: 47,   growth: 8.7 },
  'asslah':       { subs: 509000,  views: 59889368,    videos: 209,  growth: 6.8 },
  'aisyah':       { subs: 468000,  views: 39752334,    videos: 233,  growth: 4.5 },
  'capik':        { subs: 56200,       views: 1239709,           videos: 33,    growth: 0   },
  'riev':         { subs: 142000,  views: 4325038,     videos: 56,   growth: 7.2 },
}

export const TALENTS: Talent[] = TALENT_DEFS.map(([slug, name, aliases, status]) => ({
  id: slug,
  slug,
  name,
  aliases,
  status,
  avatar: avatarGradient(name),
  initials: name.split(' ').map((w: string) => w[0]).slice(0, 2).join('').toUpperCase(),
  avatar_url: AVATAR_URLS[slug],
  youtube_url: `https://youtube.com/${YOUTUBE_HANDLES[slug] ?? '@' + slug}`,
  social: {
    youtube: `https://youtube.com/${YOUTUBE_HANDLES[slug] ?? '@' + slug}`,
    instagram: `https://instagram.com/${slug.replace(/-/g, '')}`,
    tiktok: `https://tiktok.com/@${slug.replace(/-/g, '')}`,
  },
  is_public: true,
  last_synced_at: '2 hours ago',
  ...(STAT_TABLE[slug] ?? { subs: 100000, views: 5000000, videos: 30, growth: 2.0 }),
}))

export const SEASONS: Season[] = [
  {
    id: 's2026', slug: 's2026', name: 'Season 2026', status: 'active',
    start_date: '2026-01-01', end_date: '2026-12-31',
    description: 'The current AI Team lineup — 24 talents across 12 partner duos.',
    banner_hue: 350, is_public: true,
  },
]

const PARTNER_DEFS: [string, string, string, string, 'boss' | 'talent'][] = [
  ['p-boss', 'alieff-irfan', 'bella',        'Alieff Irfan + Bella', 'boss'],
  ['p1',     'daus-batjo',   'aiman',        'Daus + Aiman',         'talent'],
  ['p2',     'najla',        'harzan',       'Najla + Harzan',       'talent'],
  ['p3',     'harry',        'irfan-danial', 'Harry + Irfan',        'talent'],
  ['p4',     'nuar',         'ehin',         'Nuar + Ehin',          'talent'],
  ['p5',     'aina',         'piqa',         'Aina + Piqa',          'talent'],
  ['p6',     'fae',          'una',          'Fae + Una',            'talent'],
  ['p7',     'malkodok',     'amrie',        'Malkodok + Amrie',     'talent'],
  ['p8',     'syahmie',      'kanda',        'Syafie + Kanda',       'talent'],
  ['p9',     'rina',         'sofie',        'Rina + Sofie',         'talent'],
  ['p10',    'asslah',       'aisyah',       'Aslah + Aisyah',       'talent'],
  ['p11',    'capik',        'riev',         'Capik + Riev',         'talent'],
]

export const PARTNERS: Partner[] = PARTNER_DEFS.map(([id, t1, t2, pair_name, role]) => {
  const s1 = STAT_TABLE[t1] ?? { views: 0, videos: 0 }
  const s2 = STAT_TABLE[t2] ?? { views: 0, videos: 0 }
  return {
    id,
    season_id: 's2026',
    t1,
    t2,
    pair_name,
    t1_views: s1.views,
    t2_views: s2.views,
    combined_views: s1.views + s2.views,
    videos: s1.videos + s2.videos,
    status: 'active',
    role,
  }
})

// Talent pairs only — excludes the boss pair from public rankings/listings
export const TALENT_PARTNERS = PARTNERS.filter(p => p.role === 'talent')

// Excludes boss pair (Alieff Irfan + Bella) from all talent rankings
const BOSS_SLUGS = new Set(['alieff-irfan', 'bella'])
export const RANKING_TALENTS = TALENTS.filter(t => !BOSS_SLUGS.has(t.slug))

const VIDEO_DEFS: [string, string, string, string, number, number, number, string, string | null][] = [
  ['v1',  'aina',         '7 HARI JADI ANAK BUAH HARZAN 😭',               '14:22', 1840000, 92000, 4100, '3h',  'p1'],
  ['v2',  'alieff-irfan', 'Beli kereta baru tapi… (TIPU!)',                '18:47', 1240000, 78000, 5400, '6h',  null],
  ['v3',  'sofie',        'Kami pindah rumah baru ✨ House Tour',            '22:15', 980000,  54000, 3200, '12h', 'p2'],
  ['v4',  'harzan',       'PRANK MAKAN DURIAN BUSUK depan AINA',           '11:33', 870000,  61000, 2800, '1d',  'p1'],
  ['v5',  'mira',         'GET READY WITH ME — Konsert Hari Ini',          '08:54', 620000,  41000, 1900, '1d',  'p4'],
  ['v6',  'nuar',         'Q&A — Soalan paling cringe pernah jawab',       '16:42', 540000,  32000, 2100, '2d',  'p3'],
  ['v7',  'fae',          'Aku try makan sushi 50 kali sehari',            '13:18', 510000,  28000, 1700, '2d',  'p2'],
  ['v8',  'najla',        'Bila Mira tinggal aku dengan kucing dia',       '09:27', 480000,  37000, 2400, '3d',  'p4'],
  ['v9',  'riev',         'Kami test 10 gajet murah dari Shopee 💀',        '17:55', 410000,  22000, 1500, '3d',  'p5'],
  ['v10', 'harry',        'Aku Tinggal di Hutan Selama 24 Jam',             '25:01', 392000,  29000, 1800, '4d',  null],
  ['v11', 'rina',         'Day in the life — Pelajar Universiti',          '11:09', 340000,  18000, 1100, '4d',  'p6'],
  ['v12', 'piqa',         'TIKTOK SOUND yang aku BENCI 😤',                 '06:48', 318000,  24000, 1900, '5d',  null],
  ['v13', 'kanda',        'Cooking with Kekanda — Nasi Lemak edisi',       '14:38', 287000,  16000, 980,  '6d',  null],
  ['v14', 'amrie',        'Reaksi pertama main F1 sebenar 🏎️',              '12:21', 261000,  19000, 1400, '6d',  'p5'],
  ['v15', 'aisyah',       'Skincare routine — kulit glowing dalam 7 hari', '10:44', 248000,  21000, 1600, '1w',  'p6'],
  ['v16', 'malkodok',     'Aku jadi office boy untuk sehari 💼',            '15:12', 224000,  17000, 1200, '1w',  null],
  ['v17', 'syahmie',      'Bilik aku makeover RM500 challenge',             '13:55', 198000,  12000, 870,  '1w',  null],
  ['v18', 'una',          'Una vlog — Krabi trip with the girls',          '19:33', 176000,  9800,  720,  '1w',  null],
  ['v19', 'asslah',       'Mukbang Korean BBQ 5kg seorang ❤️🔥',             '16:08', 154000,  11000, 890,  '2w',  null],
  ['v20', 'ehin',         'Aku try job paling pelik di Malaysia',          '18:24', 132000,  8200,  640,  '2w',  null],
]

const MOCK_VIDEOS: Video[] = VIDEO_DEFS.map(
  ([id, talent_id, title, duration, view_count, like_count, comment_count, published_ago, partner_id]) => ({
    id,
    talent_id,
    title,
    duration,
    view_count,
    like_count,
    comment_count,
    published_ago,
    partner_id,
    season_id: 's2026',
    thumbnail: thumbGradient(title),
    is_hidden: false,
  })
)

// Use real YouTube videos when available, fall back to mock data
export const VIDEOS: Video[] = CACHED_VIDEOS.length > 0 ? CACHED_VIDEOS : MOCK_VIDEOS

export const SYNC_LOGS: SyncLog[] = [
  { id: 'l1', type: 'all',     status: 'success', message: '23 channels synced',      started: '2026-05-20 06:00', duration: '42s' },
  { id: 'l2', type: 'all',     status: 'success', message: '23 channels synced',      started: '2026-05-20 00:00', duration: '38s' },
  { id: 'l3', type: 'talent',  status: 'success', message: 'aina synced manually',    started: '2026-05-19 22:14', duration: '3s'  },
  { id: 'l4', type: 'all',     status: 'warning', message: '1 channel rate-limited',  started: '2026-05-19 18:00', duration: '51s' },
  { id: 'l5', type: 'all',     status: 'success', message: '23 channels synced',      started: '2026-05-19 12:00', duration: '40s' },
]

export const FEATURED_TALENT = TALENTS.find(t => t.slug === 'najla')!

export const TOTAL_SUBS    = TALENTS.reduce((a, t) => a + t.subs, 0)
export const TOTAL_VIEWS   = TALENTS.reduce((a, t) => a + t.views, 0)
export const TOTAL_VIDEOS  = TALENTS.reduce((a, t) => a + t.videos, 0)
export const TOTAL_TALENTS = TALENTS.length
