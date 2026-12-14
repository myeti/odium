import { useState } from 'react'
import { Button, Modal } from '@odium-ui/react'

export default function Placement() {
  const [top, setTop] = useState(false)
  const [center, setCenter] = useState(false)

  return (
    <>
      <div className="stack row">
        <Button soft onClick={() => setTop(true)}>
          Top
        </Button>
        <Button soft onClick={() => setCenter(true)}>
          Center
        </Button>
      </div>
      <Modal open={top} onOpenChange={setTop} title="Near the top">
        <p>The default placement.</p>
      </Modal>
      <Modal open={center} onOpenChange={setCenter} placement="center" title="Vertically centered">
        <p>For a short message.</p>
      </Modal>
    </>
  )
}
