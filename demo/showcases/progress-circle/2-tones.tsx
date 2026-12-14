import { ProgressCircle } from '@odium-ui/react'

export default function Tones() {
  return (
    <div className="stack row large">
      <ProgressCircle value={40} size="large" aria-label="Sync" />
      <ProgressCircle value={100} success size="large" aria-label="Setup" />
      <ProgressCircle value={78} warn size="large" aria-label="CPU" />
      <ProgressCircle value={94} danger size="large" aria-label="Memory" />
    </div>
  )
}
