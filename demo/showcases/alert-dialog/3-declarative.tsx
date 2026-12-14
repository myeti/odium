import { useState } from 'react'
import { AlertDialog, Button } from '@odium-ui/react'

export default function Declarative() {
  const [open, setOpen] = useState(false)
  const [acknowledged, setAcknowledged] = useState(0)

  return (
    <>
      <div className="stack row">
        <Button soft onClick={() => setOpen(true)}>
          Session expired
        </Button>
      </div>
      <p className="text muted">Acknowledged: {acknowledged}</p>
      <AlertDialog
        open={open}
        onOpenChange={setOpen}
        warn
        title="Session expired"
        message="Sign in again to keep working."
        okLabel="Got it"
        onClose={() => setAcknowledged((n) => n + 1)}
      />
    </>
  )
}
