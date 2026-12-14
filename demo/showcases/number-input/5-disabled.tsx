import { Field, NumberInput } from '@odium-ui/react'

export default function Disabled() {
  return (
    <Field label="Quota" hint="Set by your plan">
      <NumberInput value={100} disabled />
    </Field>
  )
}
