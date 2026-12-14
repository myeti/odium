import { ColorInput, Field } from '@odium-ui/react'

export default function Disabled() {
  return (
    <Field label="Theme color" hint="Set by your organization">
      <ColorInput value="#f5b544" swatches={['#f5b544', '#ff8585']} disabled />
    </Field>
  )
}
