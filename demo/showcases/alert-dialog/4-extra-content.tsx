import { useState } from 'react'
import { AlertDialog, Button, DescriptionItem, DescriptionList } from '@odium-ui/react'

export default function ExtraContent() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="stack row">
        <Button danger soft onClick={() => setOpen(true)}>
          Run the import
        </Button>
      </div>
      <AlertDialog
        open={open}
        onOpenChange={setOpen}
        danger
        title="Import failed"
        message="3 rows couldn’t be read. Fix them and import the file again."
      >
        <DescriptionList inline divided>
          <DescriptionItem label="File" value="customers.csv" />
          <DescriptionItem label="Rows">12, 48, 211</DescriptionItem>
          <DescriptionItem label="Error">
            Invalid date in <code>signed_at</code>
          </DescriptionItem>
        </DescriptionList>
      </AlertDialog>
    </>
  )
}
