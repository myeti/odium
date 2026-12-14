import { CircleCheck, CircleX, Clock, Flame } from 'lucide-react'
import { Tag } from '@odium-ui/react'

export default function Icons() {
  return (
    <div className="stack row">
      <Tag success soft icon={<CircleCheck />}>
        Paid
      </Tag>
      <Tag warn soft icon={<Clock />}>
        Pending
      </Tag>
      <Tag danger soft icon={<CircleX />}>
        Refused
      </Tag>
      <Tag danger plain icon={<Flame />}>
        Hot
      </Tag>
    </div>
  )
}
