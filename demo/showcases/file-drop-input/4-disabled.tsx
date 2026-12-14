import { Field, FileDropInput } from '@odium-ui/react'

export default function Disabled() {
  return (
    <Field label="Attachments" hint="Uploads are paused">
      <FileDropInput name="attachments" disabled />
    </Field>
  )
}
