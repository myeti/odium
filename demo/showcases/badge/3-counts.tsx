import { Mail } from 'lucide-react'
import { Badge, Button } from '@odium-ui/react'

export default function Counts() {
  return (
    <div className="stack row">
      <Badge main count={8} />
      <Badge danger plain count={120} hiddenText="unread messages" />
      <Badge warn count={12} max={9} hiddenText="alerts" />
      <Button soft iconLeft={<Mail />}>
        Inbox <Badge main count={3} hiddenText="unread" />
      </Button>
    </div>
  )
}
