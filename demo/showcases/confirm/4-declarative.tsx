import { useState } from 'react'
import { Button, Confirm } from '@odium-ui/react'

export default function Declarative() {
  const [open, setOpen] = useState(false)
  const [result, setResult] = useState('—')

  return (
    <>
      <div className="stack row">
        <Button main plain onClick={() => setOpen(true)}>
          Leave page
        </Button>
      </div>
      <p className="text muted">Last answer: {result}</p>
      <Confirm
        open={open}
        onOpenChange={setOpen}
        title="Leave this page?"
        message="Your unsaved changes will be lost."
        confirmLabel="Leave"
        cancelLabel="Stay"
        onConfirm={() => setResult('Left')}
        onCancel={() => setResult('Stayed')}
      />
    </>
  )
}
