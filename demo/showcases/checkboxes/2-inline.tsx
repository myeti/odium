import { useState } from 'react'
import { Checkboxes, Field } from '@odium-ui/react'

export default function Inline() {
  const [days, setDays] = useState<string[]>(['Mon', 'Tue', 'Wed', 'Thu', 'Fri'])

  return (
    <Field label="Working days">
      <Checkboxes
        value={days}
        onChange={setDays}
        name="days"
        options={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
        inline
      />
    </Field>
  )
}
