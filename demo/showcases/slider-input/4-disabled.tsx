import { Field, SliderInput } from '@odium-ui/react'

export default function Disabled() {
  return (
    <Field label="Quality" hint="Set by your plan">
      <SliderInput value={75} disabled />
    </Field>
  )
}
