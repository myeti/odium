import { Field, NumberInput } from '@odium-ui/react'

export default function WithoutStepper() {
  return (
    <Field label="Price">
      <NumberInput name="price" step={0.01} min={0} stepper={false} placeholder="0.00" right="€" />
    </Field>
  )
}
