import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { Button, Field, FileDropInput, Grid, GridItem } from '@odium-ui/react'

// 2 MB per file.
const maxSize = z.array(z.instanceof(File).refine((file) => file.size <= 2 * 1024 ** 2, 'Each file must be under 2 MB'))

export default function Validation() {
  const [attachments, setAttachments] = useState<File[]>([])
  const [avatar, setAvatar] = useState<File[]>([])
  const [submitted, setSubmitted] = useState('')

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSubmitted(
      JSON.stringify([...data.entries()].map(([key, value]) => [key, value instanceof File ? value.name : value])),
    )
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <Grid cols={2}>
        <GridItem>
          <Field label="Attachments" hint="Under 2 MB each">
            <FileDropInput
              value={attachments}
              onChange={setAttachments}
              name="attachments"
              accept="image/*,.pdf"
              multiple
              schema={maxSize}
            />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="Avatar" hint="Required">
            <FileDropInput value={avatar} onChange={setAvatar} name="avatar" accept="image/png,image/jpeg" required />
          </Field>
        </GridItem>
      </Grid>
      <div className="stack row">
        <Button type="submit" main plain>
          Upload
        </Button>
        <output className="text muted small">{submitted}</output>
      </div>
    </form>
  )
}
