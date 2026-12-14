import { useState } from 'react'
import { Button, Modal } from '@odium-ui/react'

export default function Closing() {
  const [persistent, setPersistent] = useState(false)
  const [locked, setLocked] = useState(false)

  return (
    <>
      <div className="stack row">
        <Button soft onClick={() => setPersistent(true)}>
          Persistent
        </Button>
        <Button soft onClick={() => setLocked(true)}>
          Not dismissible
        </Button>
      </div>
      <Modal open={persistent} onOpenChange={setPersistent} persistent title="Persistent">
        <p>A backdrop click doesn’t close this one; Escape and the close button still do.</p>
      </Modal>
      <Modal
        open={locked}
        onOpenChange={setLocked}
        dismissible={false}
        title="Accept the new terms"
        footer={
          <>
            <Button soft onClick={() => setLocked(false)}>
              Later
            </Button>
            <Button main plain onClick={() => setLocked(false)}>
              Accept
            </Button>
          </>
        }
      >
        <p>Only the buttons below close this one.</p>
      </Modal>
    </>
  )
}
