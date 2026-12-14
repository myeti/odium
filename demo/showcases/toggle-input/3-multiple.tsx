import { useState } from 'react'
import { Field, ToggleInput } from '@odium-ui/react'

const weekDays = [
  { label: 'Mon', value: 'mon' },
  { label: 'Tue', value: 'tue' },
  { label: 'Wed', value: 'wed' },
  { label: 'Thu', value: 'thu' },
  { label: 'Fri', value: 'fri' },
  { label: 'Sat', value: 'sat' },
  { label: 'Sun', value: 'sun' },
]

export default function Multiple() {
  const [days, setDays] = useState<string[]>(['mon', 'tue', 'wed', 'thu', 'fri'])

  return (
    <Field label="Working days" hint={days.join(', ') || 'None'}>
      <ToggleInput value={days} onChange={(value) => setDays(value)} name="days" options={weekDays} multiple />
    </Field>
  )
}
