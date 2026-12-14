import { CheckboxInput, Field } from '@odium-ui/react'

export default function Disabled() {
  return (
    <>
      <Field hint="Enforced by your admin">
        <CheckboxInput value={true} label="Two-factor authentication" disabled />
      </Field>
      <Field>
        <CheckboxInput value={false} label="Single sign-on (Enterprise plan)" disabled />
      </Field>
    </>
  )
}
