import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { Button, Field, FileInput, Grid, GridItem } from '@odium-ui/react'

const maxPhotos = z.array(z.instanceof(File)).max(3, 'At most 3 photos')

export default function Validation() {
  const [resume, setResume] = useState<File[]>([])
  const [photos, setPhotos] = useState<File[]>([])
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
          <Field label="Resume" hint="Required">
            <FileInput value={resume} onChange={setResume} name="resume" accept=".pdf,application/pdf" required />
          </Field>
        </GridItem>
        <GridItem>
          <Field label="Photos" hint="Up to 3 images">
            <FileInput value={photos} onChange={setPhotos} name="photos" accept="image/*" multiple schema={maxPhotos} />
          </Field>
        </GridItem>
      </Grid>
      <div className="stack row">
        <Button type="submit" main plain>
          Apply
        </Button>
        <output className="text muted small">{submitted}</output>
      </div>
    </form>
  )
}
