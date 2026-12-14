import { useState } from 'react'
import { Field, FileInput } from '@odium-ui/react'

export default function Basic() {
  const [resume, setResume] = useState<File[]>([])

  return (
    <Field label="Resume" hint="PDF only">
      <FileInput value={resume} onChange={setResume} name="resume" accept=".pdf,application/pdf" />
    </Field>
  )
}
