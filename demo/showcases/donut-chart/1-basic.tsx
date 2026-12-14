import { DonutChart } from '@odium-ui/react'

const budget = [
  { label: 'Engineering', value: 1840000 },
  { label: 'Sales', value: 920000 },
  { label: 'Marketing', value: 610000 },
  { label: 'Operations', value: 380000 },
  { label: 'Support', value: 240000 },
]

export default function Basic() {
  return <DonutChart items={budget} title="Budget by department" totalLabel="Annual budget" />
}
