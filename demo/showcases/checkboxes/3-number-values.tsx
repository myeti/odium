import { useState } from 'react'
import { Checkboxes, Field } from '@odium-ui/react'

const options = [
  { label: 'Read', value: 1 },
  { label: 'Write', value: 2 },
  { label: 'Delete', value: 4 },
]

export default function NumberValues() {
  const [permissions, setPermissions] = useState<number[]>([1])

  return (
    <Field label="Permissions" hint={`Value: ${JSON.stringify(permissions)}`}>
      <Checkboxes value={permissions} onChange={setPermissions} name="permissions" options={options} inline />
    </Field>
  )
}
