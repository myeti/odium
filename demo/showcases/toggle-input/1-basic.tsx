import { useState } from 'react'
import { Field, ToggleInput } from '@odium-ui/react'

const periods = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
]

export default function Basic() {
  const [period, setPeriod] = useState<string | null>('week')

  return (
    <Field label="Period" hint={`Value: ${period}`}>
      <ToggleInput value={period} onChange={setPeriod} name="period" options={periods} />
    </Field>
  )
}
