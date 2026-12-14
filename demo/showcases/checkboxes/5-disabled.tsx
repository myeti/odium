import { Checkboxes, Field } from '@odium-ui/react'

export default function Disabled() {
  return (
    <Field label="Permissions" hint="Set by your role">
      <Checkboxes value={['Read']} options={['Read', 'Write', 'Delete']} inline disabled />
    </Field>
  )
}
