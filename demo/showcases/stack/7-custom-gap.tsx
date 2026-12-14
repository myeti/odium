import type { CSSProperties } from 'react'
import { Tag } from '@odium-ui/react'

export default function CustomGap() {
  return (
    <div className="stack row" style={{ '--od-stack-gap': 'var(--od-space-xl)' } as CSSProperties}>
      <Tag soft>space-xl</Tag>
      <Tag soft>apart</Tag>
      <Tag soft>in a row</Tag>
    </div>
  )
}
