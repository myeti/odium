import { PieChart } from '@odium-ui/react'

const euros = new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
const costs = [
  { label: 'Compute', value: 18420 },
  { label: 'Storage', value: 6310 },
  { label: 'Network', value: 3980 },
  { label: 'Support', value: 1500 },
]

export default function Formats() {
  return (
    <PieChart
      items={costs}
      format={(v) => euros.format(v)}
      title="Cloud costs, November"
      valueLabel="Cost"
      shareLabel="Share of the bill"
    />
  )
}
