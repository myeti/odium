import { Field, SelectInput, StringInput, SwitchInput } from '@odium-ui/react'

export default function Inline() {
  return (
    <>
      <Field label="Display name" inline>
        <StringInput defaultValue="Ada Lovelace" name="display-name" />
      </Field>
      <Field label="Language" hint="Used in emails" inline>
        <SelectInput
          defaultValue="en"
          name="language"
          options={[
            { label: 'English', value: 'en' },
            { label: 'French', value: 'fr' },
          ]}
        />
      </Field>
      <Field label="Notifications" inline>
        <SwitchInput defaultValue name="mentions" label="Email me about mentions" />
      </Field>
    </>
  )
}
