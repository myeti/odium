import { useState } from 'react'
import { Button, Tag, Tooltip } from '@odium-ui/react'

export default function Controlled() {
  const [target, setTarget] = useState<HTMLElement | null>(null)
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="stack row">
        <span ref={setTarget}>
          <Tag label="Target element" />
        </span>
        <Button soft onClick={() => setOpen(!open)}>
          {open ? 'Hide' : 'Show'} the tooltip
        </Button>
      </div>
      <Tooltip target={target} open={open} placement="bottom" text="Controlled tooltip" />
    </>
  )
}
