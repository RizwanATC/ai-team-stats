import type { ThreadsPostData } from '@/app/api/threads-feed/route'
import { ThreadsIcon, HeartIcon, ArrowIcon } from '@/components/shared/Icons'
import { fmtNum } from '@/lib/utils'

function timeAgo(ts: number) {
  if (!ts) return ''
  const diff = Date.now() / 1000 - ts
  if (diff < 3600)  return `${Math.floor(diff / 60)}m`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`
  if (diff < 604800) return `${Math.floor(diff / 86400)}d`
  return `${Math.floor(diff / 604800)}w`
}

export default function ThreadsPostCard({ post }: { post: ThreadsPostData }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 14,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Author row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px 10px' }}>
        {post.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.avatar}
            alt={post.name}
            referrerPolicy="no-referrer"
            crossOrigin="anonymous"
            style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
          />
        ) : (
          <div style={{
            width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
            background: 'oklch(0.40 0.12 320)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, fontWeight: 700, color: '#fff',
          }}>
            {post.username[0]?.toUpperCase()}
          </div>
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {post.name || post.username}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-faint)' }}>
            @{post.username} · {timeAgo(post.timestamp)}
          </div>
        </div>
        <div style={{ color: 'oklch(0.65 0.14 320)', flexShrink: 0 }}>
          <ThreadsIcon size={15} />
        </div>
      </div>

      {/* Post text */}
      {post.text && (
        <div style={{
          padding: '0 16px 12px',
          fontSize: 13.5,
          color: 'var(--text)',
          lineHeight: 1.55,
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          display: '-webkit-box',
          WebkitLineClamp: 6,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {post.text}
        </div>
      )}

      {/* Image */}
      {post.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.image}
          alt=""
          referrerPolicy="no-referrer"
          crossOrigin="anonymous"
          style={{ width: '100%', maxHeight: 300, objectFit: 'cover', display: 'block' }}
        />
      )}

      {/* Footer */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 16px 12px',
        borderTop: '1px solid var(--border)',
        marginTop: 'auto',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-faint)' }}>
            <HeartIcon size={13} /> {fmtNum(post.likes)}
          </span>
          <span style={{ fontSize: 12, color: 'var(--text-faint)' }}>
            {fmtNum(post.replies)} replies
          </span>
        </div>
        <a
          href={post.permalink}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 4,
            fontSize: 11, fontWeight: 600, color: 'oklch(0.65 0.14 320)',
            textDecoration: 'none',
          }}
        >
          View <ArrowIcon size={11} />
        </a>
      </div>
    </div>
  )
}
