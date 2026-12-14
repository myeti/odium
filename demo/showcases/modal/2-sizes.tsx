import { useState } from 'react'
import { Button, Modal } from '@odium-ui/react'

const sizes = ['default', 'wide', 'full'] as const

export default function Sizes() {
  const [size, setSize] = useState<(typeof sizes)[number]>('default')
  const [open, setOpen] = useState(false)

  const show = (value: (typeof sizes)[number]) => {
    setSize(value)
    setOpen(true)
  }

  return (
    <>
      <div className="stack row">
        {sizes.map((s) => (
          <Button key={s} soft onClick={() => show(s)}>
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </Button>
        ))}
      </div>
      <Modal
        open={open}
        onOpenChange={setOpen}
        size={size}
        title="Report settings"
        subtitle={`Size: ${size}`}
        footer={
          <Button soft onClick={() => setOpen(false)}>
            Close
          </Button>
        }
      >
        <p>The dialog sits in the top layer, above everything, with the page behind it inert.</p>
      </Modal>
    </>
  )
}
