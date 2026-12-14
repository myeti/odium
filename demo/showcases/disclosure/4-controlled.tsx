import { useState } from 'react'
import { Button, Disclosure } from '@odium-ui/react'

export default function Controlled() {
  const [open, setOpen] = useState(true)

  return (
    <>
      <Disclosure open={open} onOpenChange={setOpen} title="Advanced settings" subtitle="For administrators">
        <p>Rate limits, IP allow-lists and API tokens.</p>
      </Disclosure>
      <div className="stack row">
        <Button small soft onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Open'} from outside
        </Button>
        <span className="text muted small">Open: {String(open)}</span>
      </div>
    </>
  )
}
