import { NextResponse } from 'next/server'

export const revalidate = 300 // cache 5 min

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'

export interface ThreadsPostData {
  id: string
  username: string
  name: string
  avatar: string
  text: string
  image?: string
  likes: number
  replies: number
  timestamp: number
  permalink: string
}

function extractStr(chunk: string, key: string): string | null {
  const m = chunk.match(new RegExp('"' + key + '":"((?:[^\\\\"]|\\\\.)*)"'))
  if (!m) return null
  return m[1]
    .replace(/\\\//g, '/')
    .replace(/\\n/g, '\n')
    .replace(/\\u([\dA-Fa-f]{4})/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, '\\')
}

function extractNum(chunk: string, key: string): number {
  const m = chunk.match(new RegExp('"' + key + '":(\\d+)'))
  return m ? parseInt(m[1]) : 0
}

export async function GET() {
  try {
    const res = await fetch('https://www.threads.net/tag/aiteam', {
      headers: {
        'User-Agent': UA,
        'Accept': 'text/html,*/*',
        'Accept-Language': 'en-US,en;q=0.9',
        'Sec-Fetch-Dest': 'document',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'none',
      },
      cache: 'no-store',
    })

    const html = await res.text()
    const posts: ThreadsPostData[] = []
    let pos = 0

    while (true) {
      const idx = html.indexOf('"thread_items":[{', pos)
      if (idx === -1) break

      const chunk = html.slice(idx, idx + 8000)

      const username = extractStr(chunk, 'username')
      const name = extractStr(chunk, 'full_name') ?? username ?? ''
      const avatar = extractStr(chunk, 'profile_pic_url') ?? ''
      const code = extractStr(chunk, 'code')
      const pk = extractStr(chunk.slice(0, 300), 'pk')

      // caption is nested inside {"caption":{"text":"..."}}
      const captionIdx = chunk.indexOf('"caption":{')
      const text = captionIdx !== -1
        ? (extractStr(chunk.slice(captionIdx, captionIdx + 1000), 'text') ?? '')
        : ''

      // image: first candidate url from image_versions2
      const imgIdx = chunk.indexOf('"image_versions2":{')
      let image: string | undefined
      if (imgIdx !== -1) {
        const candidatesIdx = chunk.indexOf('"candidates":[{', imgIdx)
        if (candidatesIdx !== -1) {
          image = extractStr(chunk.slice(candidatesIdx, candidatesIdx + 500), 'url') ?? undefined
        }
      }

      const likes = extractNum(chunk, 'like_count')
      const replies = extractNum(chunk, 'direct_reply_count')
      const timestamp = extractNum(chunk, 'taken_at')

      const permalink = code
        ? `https://www.threads.com/@${username}/post/${code}`
        : username
          ? `https://www.threads.com/@${username}`
          : ''

      if (username && permalink) {
        posts.push({
          id: pk ?? code ?? String(pos),
          username: username,
          name: name,
          avatar,
          text,
          image,
          likes,
          replies,
          timestamp,
          permalink,
        })
      }

      pos = idx + 1
    }

    return NextResponse.json({ posts, count: posts.length })
  } catch (err) {
    return NextResponse.json({ posts: [], error: String(err) })
  }
}
