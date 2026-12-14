import { Field, ToggleInput } from '@odium-ui/react'

const densities = [
  { label: 'Compact', value: 'compact' },
  { label: 'Comfortable', value: 'comfortable' },
]

export default function Disabled() {
  return (
    <Field label="Density" hint="Set by your admin">
      <ToggleInput value="compact" options={densities} disabled />
    </Field>
  )
}
