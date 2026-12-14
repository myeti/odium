import { ArrowRight, Download, Plus, Settings, Trash2 } from 'lucide-react'
import { Button } from '@odium-ui/react'

export default function Icons() {
  return (
    <div className="stack row">
      <Button main plain iconLeft={<Plus />}>
        New report
      </Button>
      <Button iconRight={<ArrowRight />}>Continue</Button>
      <Button soft iconLeft={<Download />} iconRight={<ArrowRight />}>
        Export
      </Button>
      <Button aria-label="Settings" iconLeft={<Settings />} />
      <Button danger soft aria-label="Delete" iconLeft={<Trash2 />} />
    </div>
  )
}
