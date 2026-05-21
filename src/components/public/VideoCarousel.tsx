'use client'

import { useState, useRef, useEffect } from 'react'
import VideoCard from './VideoCard'
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/shared/Icons'
import type { Video, Talent } from '@/types'

const CARD_W = 380
const GAP = 16

interface Props {
  videos: Video[]
  talents: Talent[]
}

export default function VideoCarousel({ videos, talents }: Props) {
  const [idx, setIdx] = useState(0)
  const [cw, setCw] = useState(800)
  const containerRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef(0)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setCw(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const prev = () => setIdx(i => Math.max(0, i - 1))
  const next = () => setIdx(i => Math.min(videos.length - 1, i + 1))

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (diff > 40) next()
    else if (diff < -40) prev()
  }

  // Keep current card horizontally centered in container
  const trackX = cw / 2 - CARD_W / 2 - idx * (CARD_W + GAP)

  return (
    <div
      ref={containerRef}
      style={{ position: 'relative', overflow: 'hidden', paddingBottom: 24 }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Track */}
      <div
        style={{
          display: 'flex',
          gap: GAP,
          transform: `translateX(${trackX}px)`,
          transition: 'transform 0.42s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          alignItems: 'center',
        }}
      >
        {videos.map((video, i) => {
          const d = i - idx
          const abs = Math.abs(d)
          const scale = abs === 0 ? 1 : abs === 1 ? 0.78 : 0.64
          const opacity = abs === 0 ? 1 : abs === 1 ? 0.25 : abs === 2 ? 0.1 : 0
          return (
            <div
              key={video.id}
              onClick={d !== 0 ? () => setIdx(i) : undefined}
              style={{
                flexShrink: 0,
                width: CARD_W,
                transform: `scale(${scale})`,
                transformOrigin: 'center center',
                opacity,
                transition:
                  'transform 0.42s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.42s',
                cursor: d !== 0 ? 'pointer' : 'default',
                pointerEvents: abs > 3 ? 'none' : 'auto',
                userSelect: 'none',
              }}
            >
              <VideoCard
                video={video}
                talent={talents.find(t => t.slug === video.talent_id)}
              />
            </div>
          )
        })}
      </div>

      {/* Edge fade */}
      <div style={{
        position: 'absolute', inset: '0 auto 24px 0', width: 72,
        background: 'linear-gradient(to right, var(--bg) 30%, transparent)',
        pointerEvents: 'none', zIndex: 2,
      }} />
      <div style={{
        position: 'absolute', inset: '0 0 24px auto', width: 72,
        background: 'linear-gradient(to left, var(--bg) 30%, transparent)',
        pointerEvents: 'none', zIndex: 2,
      }} />

      {/* Prev button */}
      {idx > 0 && (
        <button
          onClick={prev}
          style={{
            position: 'absolute', left: 10, top: '45%',
            transform: 'translateY(-50%)',
            width: 48, height: 48, borderRadius: '50%',
            background: 'rgba(255,255,255,0.12)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.22)',
            color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 0,
            cursor: 'pointer', zIndex: 10,
            transition: 'background 0.15s, transform 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.22)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1.08)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1)' }}
        >
          <ChevronLeftIcon size={22} />
        </button>
      )}

      {/* Next button */}
      {idx < videos.length - 1 && (
        <button
          onClick={next}
          style={{
            position: 'absolute', right: 10, top: '45%',
            transform: 'translateY(-50%)',
            width: 48, height: 48, borderRadius: '50%',
            background: 'rgba(255,255,255,0.12)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.22)',
            color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 0,
            cursor: 'pointer', zIndex: 10,
            transition: 'background 0.15s, transform 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.22)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1.08)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1)' }}
        >
          <ChevronRightIcon size={22} />
        </button>
      )}

      {/* Dot indicators */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        display: 'flex', justifyContent: 'center', gap: 5,
      }}>
        {videos.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            style={{
              width: i === idx ? 18 : 5,
              height: 5,
              borderRadius: 3,
              background: i === idx ? 'var(--accent)' : 'rgba(255,255,255,0.2)',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              transition: 'width 0.3s, background 0.3s',
            }}
          />
        ))}
      </div>
    </div>
  )
}
