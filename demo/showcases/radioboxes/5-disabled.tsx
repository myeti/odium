import { Field, Radioboxes } from '@odium-ui/react'

const regions = [
  { label: 'Europe', value: 'eu' },
  { label: 'United States', value: 'us' },
]

export default function Disabled() {
  return (
    <Field label="Data region" hint="Set when the workspace was created">
      <Radioboxes value="eu" options={regions} inline disabled />
    </Field>
  )
}
