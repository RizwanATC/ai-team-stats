/**
 * Fetches real YouTube data for all AI Team talents:
 *   - Channel stats (subs, views, video count)
 *   - Channel profile picture (avatar)
 *   - Latest 15 videos per talent (title, thumbnail, views, likes, comments, duration)
 *
 * Writes results to:
 *   - src/lib/data/mock.ts        (stats)
 *   - src/lib/data/youtube-cache.ts  (avatars + videos)
 *
 * Usage:
 *   node scripts/fetch-youtube-stats.mjs
 */

import { readFileSync, writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import { TALENT_CHANNELS } from './youtube-handles.mjs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')

// ─── Load .env.local ─────────────────────────────────────────────────────────
function loadEnv() {
  try {
    const raw = readFileSync(join(ROOT, '.env.local'), 'utf-8')
    for (const line of raw.split('\n')) {
      const eq = line.indexOf('=')
      if (eq === -1) continue
      const key = line.slice(0, eq).trim()
      const val = line.slice(eq + 1).trim().replace(/^["']|["']$/g, '')
      if (key === 'YOUTUBE_API_KEY') process.env.YOUTUBE_API_KEY = val
    }
  } catch { /* rely on existing env */ }
}

loadEnv()

const TALENT_PARTNER_MAP = {
  'alieff-irfan': 'p-boss', 'bella':        'p-boss',
  'daus-batjo':   'p1',     'aiman':        'p1',
  'najla':        'p2',     'harzan':       'p2',
  'harry':        'p3',     'irfan-danial': 'p3',
  'nuar':         'p4',     'ehin':         'p4',
  'aina':         'p5',     'piqa':         'p5',
  'fae':          'p6',     'una':          'p6',
  'malkodok':     'p7',     'amrie':        'p7',
  'syahmie':      'p8',     'kanda':        'p8',
  'rina':         'p9',     'sofie':        'p9',
  'asslah':       'p10',    'aisyah':       'p10',
  'capik':        'p11',    'riev':         'p11',
}

const API_KEY = process.env.YOUTUBE_API_KEY
if (!API_KEY) {
  console.error('\n❌ YOUTUBE_API_KEY not found. Add it to .env.local\n')
  process.exit(1)
}

const YT = 'https://www.googleapis.com/youtube/v3'

// ─── API helpers ─────────────────────────────────────────────────────────────
async function get(endpoint, params) {
  const url = `${YT}/${endpoint}?${new URLSearchParams({ ...params, key: API_KEY })}`
  const res = await fetch(url)
  const data = await res.json()
  if (data.error) throw new Error(`YouTube API: ${data.error.message}`)
  return data
}

// Convert ISO 8601 duration (PT4M13S) → "4:13"
function parseDuration(iso = '') {
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)
  if (!m) return '0:00'
  const h = parseInt(m[1] ?? '0')
  const min = parseInt(m[2] ?? '0')
  const s = parseInt(m[3] ?? '0')
  if (h > 0) return `${h}:${String(min).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  return `${min}:${String(s).padStart(2, '0')}`
}

// Relative time from ISO date string
function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins  = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days  = Math.floor(diff / 86400000)
  const weeks = Math.floor(days / 7)
  const months = Math.floor(days / 30)
  const years = Math.floor(days / 365)
  if (mins < 60)   return `${mins}m`
  if (hours < 24)  return `${hours}h`
  if (days < 7)    return `${days}d`
  if (weeks < 4)   return `${weeks}w`
  if (months < 12) return `${months}mo`
  return `${years}y`
}

// Best available thumbnail URL
function bestThumb(thumbnails = {}) {
  return (thumbnails.maxres ?? thumbnails.standard ?? thumbnails.high ?? thumbnails.medium ?? thumbnails.default)?.url ?? ''
}

// ─── Main ─────────────────────────────────────────────────────────────────────
const todo = TALENT_CHANNELS.filter(t => t.value.trim() !== '')
console.log(`\n🔍 Fetching data for ${todo.length} talent(s)...\n`)

const channelResults = []   // { slug, channelId, subs, views, videos, avatarUrl, uploadsPlaylistId }
const allVideos = []        // Video objects for youtube-cache.ts

// ── Step 1: fetch channel info ────────────────────────────────────────────────
for (const talent of todo) {
  try {
    const data = await get('channels', {
      part: 'snippet,statistics,contentDetails',
      forHandle: talent.value.startsWith('@') ? talent.value : `@${talent.value}`,
    })

    const ch = data.items?.[0]
    if (!ch) {
      console.log(`  ✗ ${talent.slug.padEnd(18)} — channel not found`)
      continue
    }

    const s = ch.statistics
    const subs   = parseInt(s.subscriberCount  ?? '0')
    const views  = parseInt(s.viewCount         ?? '0')
    const videos = parseInt(s.videoCount        ?? '0')
    const avatarUrl = bestThumb(ch.snippet.thumbnails)
    const uploadsPlaylistId = ch.contentDetails?.relatedPlaylists?.uploads ?? ''

    channelResults.push({ slug: talent.slug, channelId: ch.id, subs, views, videos, avatarUrl, uploadsPlaylistId })

    const subsDisplay  = subs >= 1000000 ? (subs/1000000).toFixed(1)+'M' : (subs/1000).toFixed(0)+'K'
    console.log(`  ✓ ${talent.slug.padEnd(18)} ${ch.snippet.title.padEnd(26)} ${subsDisplay.padStart(7)} subs`)

    await new Promise(r => setTimeout(r, 120))
  } catch (err) {
    console.log(`  ✗ ${talent.slug.padEnd(18)} — ${err.message}`)
  }
}

console.log(`\n  ✅ ${channelResults.length} channels fetched\n`)

// ── Step 2: fetch latest videos for each channel ──────────────────────────────
console.log('🎬 Fetching latest videos...\n')

for (const ch of channelResults) {
  if (!ch.uploadsPlaylistId) continue

  try {
    // Get latest 15 video IDs from uploads playlist
    const playlistData = await get('playlistItems', {
      part: 'snippet',
      playlistId: ch.uploadsPlaylistId,
      maxResults: '15',
    })

    const items = playlistData.items ?? []
    if (items.length === 0) continue

    const videoIds = items.map(i => i.snippet.resourceId.videoId).join(',')

    // Batch fetch stats + duration for all videos at once
    const videoData = await get('videos', {
      part: 'snippet,statistics,contentDetails',
      id: videoIds,
    })

    for (const v of (videoData.items ?? [])) {
      allVideos.push({
        id: v.id,
        youtube_video_id: v.id,
        talent_id: ch.slug,
        title: v.snippet.title,
        duration: parseDuration(v.contentDetails?.duration),
        view_count: parseInt(v.statistics?.viewCount   ?? '0'),
        like_count: parseInt(v.statistics?.likeCount   ?? '0'),
        comment_count: parseInt(v.statistics?.commentCount ?? '0'),
        published_ago: timeAgo(v.snippet.publishedAt),
        published_at: v.snippet.publishedAt,
        partner_id: TALENT_PARTNER_MAP[ch.slug] ?? null,
        season_id: 's2026',
        thumbnail: bestThumb(v.snippet.thumbnails),
        is_hidden: false,
      })
    }

    console.log(`  ✓ ${ch.slug.padEnd(18)} — ${videoData.items?.length ?? 0} videos`)
    await new Promise(r => setTimeout(r, 120))
  } catch (err) {
    console.log(`  ✗ ${ch.slug.padEnd(18)} — ${err.message}`)
  }
}

// Sort all videos newest first
allVideos.sort((a, b) => new Date(b.published_at ?? 0).getTime() - new Date(a.published_at ?? 0).getTime())

console.log(`\n  ✅ ${allVideos.length} videos fetched\n`)

// ── Step 3: patch mock.ts with real stats ─────────────────────────────────────
let mockContent = readFileSync(join(ROOT, 'src/lib/data/mock.ts'), 'utf-8')

for (const { slug, subs, views, videos } of channelResults) {
  const pattern = new RegExp(
    `('${slug}'\\s*:\\s*\\{\\s*subs:\\s*)\\d+([^}]*views:\\s*)\\d+([^}]*videos:\\s*)\\d+`,
    's'
  )
  if (pattern.test(mockContent)) {
    mockContent = mockContent.replace(pattern, `$1${subs}$2${views}$3${videos}`)
  }
}

writeFileSync(join(ROOT, 'src/lib/data/mock.ts'), mockContent, 'utf-8')
console.log('📝 mock.ts updated with real stats')

// ── Step 4: write youtube-cache.ts ───────────────────────────────────────────
const avatarLines = channelResults
  .filter(c => c.avatarUrl)
  .map(c => `  '${c.slug}': '${c.avatarUrl}',`)
  .join('\n')

const videoLines = allVideos.map(v => {
  const thumb = v.thumbnail.replace(/'/g, "\\'")
  const title = v.title.replace(/'/g, "\\'").replace(/\\/g, '\\\\')
  return [
    `  {`,
    `    id: '${v.id}',`,
    `    youtube_video_id: '${v.id}',`,
    `    talent_id: '${v.talent_id}',`,
    `    title: '${title}',`,
    `    duration: '${v.duration}',`,
    `    view_count: ${v.view_count},`,
    `    like_count: ${v.like_count},`,
    `    comment_count: ${v.comment_count},`,
    `    published_ago: '${v.published_ago}',`,
    `    published_at: '${v.published_at}',`,
    `    partner_id: ${v.partner_id ? `'${v.partner_id}'` : 'null'},`,
    `    season_id: 's2026',`,
    `    thumbnail: '${thumb}',`,
    `    is_hidden: false,`,
    `  },`,
  ].join('\n')
}).join('\n')

const cacheContent = `// Auto-generated by: npm run fetch-stats
// Last updated: ${new Date().toISOString()}
// Do not edit manually — run the script to regenerate

import type { Video } from '@/types'

export const AVATAR_URLS: Record<string, string> = {
${avatarLines}
}

export const CACHED_VIDEOS: Video[] = [
${videoLines}
]
`

writeFileSync(join(ROOT, 'src/lib/data/youtube-cache.ts'), cacheContent, 'utf-8')
console.log('📝 youtube-cache.ts updated with avatars + videos')

console.log(`\n✅ All done!`)
console.log(`   • ${channelResults.length} channels synced`)
console.log(`   • ${allVideos.length} videos cached`)
console.log(`\n   Restart dev server: npm run dev\n`)
