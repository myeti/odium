import { ArrowRight, Plus, Settings, Trash2 } from 'lucide-react'
import { Button } from '@odium-ui/react'

export default function Small() {
  return (
    <div className="stack row">
      <Button small>Small</Button>
      <Button small main plain iconLeft={<Plus />}>
        New report
      </Button>
      <Button small soft iconRight={<ArrowRight />}>
        Continue
      </Button>
      <Button small aria-label="Settings" iconLeft={<Settings />} />
      <Button small round danger soft aria-label="Delete" iconLeft={<Trash2 />} />
    </div>
  )
}
