import { Field, FileInput } from '@odium-ui/react'

export default function Disabled() {
  return (
    <Field label="Archive" hint="Uploads are paused">
      <FileInput name="archive" disabled />
    </Field>
  )
}
