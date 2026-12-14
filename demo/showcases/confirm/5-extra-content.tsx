import { useState } from 'react'
import { Button, CheckboxInput, Confirm } from '@odium-ui/react'

export default function ExtraContent() {
  const [open, setOpen] = useState(false)
  const [comments, setComments] = useState(true)
  const [result, setResult] = useState('—')

  const onConfirm = () => setResult(comments ? 'Report and comments deleted' : 'Report deleted')

  return (
    <>
      <div className="stack row">
        <Button danger soft onClick={() => setOpen(true)}>
          Delete report
        </Button>
      </div>
      <p className="text muted">Last answer: {result}</p>
      <Confirm
        open={open}
        onOpenChange={setOpen}
        title="Delete this report?"
        message="This cannot be undone."
        confirmLabel="Delete"
        danger
        onConfirm={onConfirm}
        onCancel={() => setResult('Kept')}
      >
        <CheckboxInput value={comments} onChange={setComments} label="Also delete its 12 comments" />
      </Confirm>
    </>
  )
}
