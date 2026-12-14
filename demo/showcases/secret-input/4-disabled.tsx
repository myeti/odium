import { Field, SecretInput } from '@odium-ui/react'

export default function Disabled() {
  return (
    <Field label="Current password" hint="Managed by your organization">
      <SecretInput value="hunter2hunter2" disabled />
    </Field>
  )
}
