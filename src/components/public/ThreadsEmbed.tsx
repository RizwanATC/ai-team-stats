'use client'

import { useEffect, useRef } from 'react'
import type { ThreadsPost } from '@/lib/data/threads-posts'

interface ThreadsEmbedProps {
  post: ThreadsPost
}

// Extract post ID from a Threads URL
// e.g. https://www.threads.net/@user/post/ABC123 → ABC123
function extractPostId(url: string): string | null {
  const m = url.match(/\/post\/([A-Za-z0-9_-]+)/)
  return m ? m[1] : null
}

export default function ThreadsEmbed({ post }: ThreadsEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const postId = extractPostId(post.url)

  useEffect(() => {
    if (!postId || !containerRef.current) return

    // Threads embed.js processes blockquotes on load and on window.instgrm?.Embeds.process()
    // We trigger re-processing after mount so dynamically added posts get rendered
    const tryProcess = () => {
      // @ts-expect-error — Threads uses same global as Instagram
      if (window.instgrm?.Embeds?.process) {
        // @ts-expect-error
        window.instgrm.Embeds.process()
      }
    }

    // Give the script a moment if it just loaded
    const t = setTimeout(tryProcess, 300)
    return () => clearTimeout(t)
  }, [postId])

  if (!postId) return null

  return (
    <div
      ref={containerRef}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {post.label && (
        <div style={{
          padding: '8px 14px',
          fontSize: 11,
          fontWeight: 700,
          color: 'var(--accent)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          borderBottom: '1px solid var(--border)',
        }}>
          {post.label}
        </div>
      )}
      <blockquote
        className="text-post-media"
        data-media-id={postId}
        style={{
          margin: 0,
          border: 'none',
          borderRadius: 0,
          minWidth: 'unset',
          maxHeight: 'unset',
          width: '100%',
        }}
      >
        <a href={post.url} target="_blank" rel="noopener noreferrer">
          View post on Threads
        </a>
      </blockquote>
    </div>
  )
}
