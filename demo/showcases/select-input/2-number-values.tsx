import { useState } from 'react'
import { Field, SelectInput } from '@odium-ui/react'

const priorities = [
  { label: 'Low', value: 1 },
  { label: 'Normal', value: 2 },
  { label: 'High', value: 3 },
  { label: 'Urgent', value: 4 },
]

export default function NumberValues() {
  const [priority, setPriority] = useState<number | null>(2)

  return (
    <Field label="Priority" hint={`Value: ${priority} (${typeof priority})`}>
      <SelectInput value={priority} onChange={setPriority} name="priority" options={priorities} />
    </Field>
  )
}
