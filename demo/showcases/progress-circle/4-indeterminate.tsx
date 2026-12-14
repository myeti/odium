import { ProgressCircle } from '@odium-ui/react'

export default function Indeterminate() {
  return (
    <div className="stack row large">
      <ProgressCircle size="small" aria-label="Loading" />
      <ProgressCircle aria-label="Loading" />
      <ProgressCircle size="large" aria-label="Loading" />
    </div>
  )
}
