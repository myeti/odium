import { Plus, Settings } from 'lucide-react'
import { Button } from '@odium-ui/react'

export default function Round() {
  return (
    <div className="stack row">
      <Button round>Round</Button>
      <Button round main soft iconLeft={<Plus />}>
        New
      </Button>
      <Button round invert plain>
        Invert
      </Button>
      <Button round soft aria-label="Settings" iconLeft={<Settings />} />
    </div>
  )
}
