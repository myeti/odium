import { ColumnChart } from '@odium-ui/react'

const quarters = ['Q1', 'Q2', 'Q3', 'Q4']
const revenue = [
  { name: 'Online', values: [156500, 182200, 191500, 243100] },
  { name: 'Retail', values: [94300, 106700, 111300, 133700] },
  { name: 'Partners', values: [38800, 49400, 56300, 68400] },
]

export default function MultipleSeries() {
  return <ColumnChart labels={quarters} series={revenue} title="Revenue by channel, 2026" />
}
