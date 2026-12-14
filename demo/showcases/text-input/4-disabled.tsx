import { Field, TextInput } from '@odium-ui/react'

export default function Disabled() {
  return (
    <Field label="Archived comment">
      <TextInput value="This ticket was closed on 2026-11-30." disabled rows={2} />
    </Field>
  )
}
