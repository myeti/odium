import { Combobox, Field } from '@odium-ui/react'

export default function Disabled() {
  return (
    <Field label="Owner" hint="Transfer the project to change it">
      <Combobox value="Ada Lovelace" options={['Ada Lovelace', 'Grace Hopper']} disabled />
    </Field>
  )
}
