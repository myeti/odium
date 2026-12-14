import { useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { Button, Field, Modal, StringInput } from '@odium-ui/react'

export default function Basic() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('Revenue')

  return (
    <>
      <div className="stack row">
        <Button main plain onClick={() => setOpen(true)}>
          Rename report
        </Button>
      </div>
      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Rename report"
        subtitle="Visible to everyone in the workspace"
        header={
          <Button small soft aria-label="Reset the name" iconLeft={<RefreshCw />} onClick={() => setName('Revenue')} />
        }
        footer={
          <>
            <Button soft onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button main plain onClick={() => setOpen(false)}>
              Save
            </Button>
          </>
        }
      >
        <Field label="Name">
          <StringInput value={name} onChange={setName} name="name" data-autofocus />
        </Field>
      </Modal>
    </>
  )
}
