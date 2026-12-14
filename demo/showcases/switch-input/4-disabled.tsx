import { Field, SwitchInput } from '@odium-ui/react'

export default function Disabled() {
  return (
    <Field hint="Managed by your admin">
      <SwitchInput value label="Audit log" disabled />
    </Field>
  )
}
