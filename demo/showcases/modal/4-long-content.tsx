import { useState } from 'react'
import { Download, Maximize2 } from 'lucide-react'
import { Button, Modal } from '@odium-ui/react'

const versions = Array.from({ length: 30 }, (_, i) => 29 - i)

export default function LongContent() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="stack row">
        <Button soft onClick={() => setOpen(true)}>
          Changelog
        </Button>
      </div>
      <Modal
        open={open}
        onOpenChange={setOpen}
        size="wide"
        title="Changelog"
        subtitle="Release notes"
        header={
          <>
            <Button small soft aria-label="Download" iconLeft={<Download />} />
            <Button small soft aria-label="Full screen" iconLeft={<Maximize2 />} />
          </>
        }
        footer={
          <Button main plain onClick={() => setOpen(false)}>
            Done
          </Button>
        }
      >
        {versions.map((minor) => (
          <p key={minor}>
            Version 1.{minor} — Improved dashboards, faster charts, and many small fixes across panels, forms and
            tables.
          </p>
        ))}
      </Modal>
    </>
  )
}
