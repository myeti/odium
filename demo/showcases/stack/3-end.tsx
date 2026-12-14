import { Button } from '@odium-ui/react'

export default function End() {
  return (
    <div className="stack row end">
      <Button soft>Cancel</Button>
      <Button main plain>
        Save
      </Button>
    </div>
  )
}
