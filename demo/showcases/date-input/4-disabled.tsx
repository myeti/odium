import { DateInput, Field } from '@odium-ui/react'

export default function Disabled() {
  return (
    <Field label="Created on">
      <DateInput value="2026-11-30" disabled />
    </Field>
  )
}
