import { Button, Tooltip } from '@odium-ui/react'

export default function Delay() {
  return (
    <div className="stack row">
      <Tooltip text="Shown at once" delay={0}>
        <Button soft>No delay</Button>
      </Tooltip>
      <Tooltip text="Shown after 200 ms">
        <Button soft>Default</Button>
      </Tooltip>
      <Tooltip text="Shown after 800 ms" delay={800}>
        <Button soft>800 ms</Button>
      </Tooltip>
    </div>
  )
}
