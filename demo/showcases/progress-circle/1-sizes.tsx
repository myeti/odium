import { useState } from 'react'
import { ProgressCircle } from '@odium-ui/react'

export default function Sizes() {
  const [value] = useState(40)

  return (
    <div className="stack row large">
      <ProgressCircle value={value} size="small" aria-label="Sync" />
      <ProgressCircle value={value} aria-label="Sync" />
      <ProgressCircle value={value} size="large" aria-label="Sync" />
    </div>
  )
}
