import { Field, SwitchInput } from '@odium-ui/react'

export default function InlineField() {
  return (
    <>
      <Field label="Appearance" inline>
        <SwitchInput name="dark" label="Dark mode" />
      </Field>
      <Field label="Tables" inline>
        <SwitchInput defaultValue name="compact" label="Compact rows" />
      </Field>
    </>
  )
}
