import { Field, NumberInput, Suggestions } from '@odium-ui/react'

export default function SuggestionsExample() {
  return (
    <Field label="Discount" hint="0 to 100, step 5">
      <NumberInput name="discount" min={0} max={100} step={5} right="%" />
      <Suggestions items={['5', '10', '15', '20', '25', '50']} />
    </Field>
  )
}
