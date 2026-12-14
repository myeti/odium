import { Field, SwitchInput } from '@odium-ui/react'

export default function Basic() {
  return (
    <>
      <Field>
        <SwitchInput defaultValue name="notifications" label="Email notifications" />
      </Field>
      <Field hint="Every Monday">
        <SwitchInput name="digest" label="Weekly digest" />
      </Field>
    </>
  )
}
