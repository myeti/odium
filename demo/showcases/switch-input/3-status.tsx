import { useState } from 'react'
import { Field, SwitchInput } from '@odium-ui/react'

export default function Status() {
  const [autoSave, setAutoSave] = useState(true)

  return (
    <Field>
      <SwitchInput
        value={autoSave}
        onChange={setAutoSave}
        name="auto-save"
        label="Auto-save drafts"
        right={autoSave ? 'On' : 'Off'}
      />
    </Field>
  )
}
