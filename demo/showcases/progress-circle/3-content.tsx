import { Check } from 'lucide-react'
import { ProgressCircle } from '@odium-ui/react'

export default function Content() {
  return (
    <div className="stack row large">
      <ProgressCircle value={5} max={8} size="large" valueText="5/8" aria-label="Tasks done" />
      <ProgressCircle value={100} success size="large" aria-label="Setup">
        <Check aria-hidden="true" />
      </ProgressCircle>
    </div>
  )
}
