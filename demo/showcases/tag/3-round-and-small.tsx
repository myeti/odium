import { Clock } from 'lucide-react'
import { Tag } from '@odium-ui/react'

export default function RoundAndSmall() {
  return (
    <div className="stack row">
      <Tag round>Round</Tag>
      <Tag main soft round>
        Beta
      </Tag>
      <Tag small>Small</Tag>
      <Tag warn soft small icon={<Clock />}>
        Pending
      </Tag>
      <Tag main soft round small>
        v2.4
      </Tag>
    </div>
  )
}
