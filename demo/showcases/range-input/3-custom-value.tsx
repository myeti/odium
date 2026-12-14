import { useState } from 'react'
import { Field, RangeInput } from '@odium-ui/react'

export default function CustomValue() {
  const [hours, setHours] = useState<[number, number]>([9, 18])

  return (
    <Field label="Opening hours">
      <RangeInput
        value={hours}
        onChange={setHours}
        max={24}
        showValue={false}
        fromLabel="Opens at"
        toLabel="Closes at"
        right={`${hours[0]}:00 – ${hours[1]}:00`}
      />
    </Field>
  )
}
