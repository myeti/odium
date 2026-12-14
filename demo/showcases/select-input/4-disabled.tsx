import { Field, SelectInput } from '@odium-ui/react'

export default function Disabled() {
  return (
    <Field label="Plan" hint="Managed by your organization">
      <SelectInput value="Pro" options={['Free', 'Pro', 'Enterprise']} disabled />
    </Field>
  )
}
