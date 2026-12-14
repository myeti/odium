import { PieChart } from '@odium-ui/react'

const sources = [
  { label: 'Organic search', value: 48210 },
  { label: 'Direct', value: 27640 },
  { label: 'Referral', value: 14980 },
  { label: 'Social', value: 9120 },
  { label: 'Email', value: 5430 },
]

export default function Basic() {
  return <PieChart items={sources} title="Sessions by traffic source" />
}
