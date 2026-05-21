import type { Talent } from '@/types'
import Avatar from './Avatar'

interface AvatarStackProps {
  talents: Talent[]
  size?: number
  overlap?: number
}

export default function AvatarStack({ talents, size = 36, overlap = 10 }: AvatarStackProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      {talents.map((talent, i) => (
        <div
          key={talent.id}
          style={{
            marginLeft: i === 0 ? 0 : -overlap,
            zIndex: talents.length - i,
            position: 'relative',
          }}
        >
          <Avatar talent={talent} size={size} ring ringColor="var(--bg-elev)" />
        </div>
      ))}
    </div>
  )
}
