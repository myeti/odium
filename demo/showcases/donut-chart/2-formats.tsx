import { DonutChart } from '@odium-ui/react'

const euros = new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR', notation: 'compact' })
const budget = [
  { label: 'Engineering', value: 1840000 },
  { label: 'Sales', value: 920000 },
  { label: 'Marketing', value: 610000 },
  { label: 'Operations', value: 380000 },
  { label: 'Support', value: 240000 },
]

export default function Formats() {
  return (
    <DonutChart
      items={budget}
      format={(v) => euros.format(v)}
      title="Budget by department"
      totalLabel="Annual budget"
    />
  )
}
