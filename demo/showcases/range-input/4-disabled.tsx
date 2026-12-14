import { Field, RangeInput } from '@odium-ui/react'

export default function Disabled() {
  return (
    <Field label="Budget">
      <RangeInput value={[30, 70]} disabled />
    </Field>
  )
}
