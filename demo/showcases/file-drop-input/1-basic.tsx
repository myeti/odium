import { useState } from 'react'
import { Field, FileDropInput } from '@odium-ui/react'

export default function Basic() {
  const [attachments, setAttachments] = useState<File[]>([])

  return (
    <Field label="Attachments" hint="Images and PDFs">
      <FileDropInput value={attachments} onChange={setAttachments} name="attachments" accept="image/*,.pdf" multiple />
    </Field>
  )
}
