import { LineChart } from '@odium-ui/react'

const days = Array.from({ length: 30 }, (_, i) => `Nov ${i + 1}`)
// A weekly rhythm (quieter weekends) on a growing trend.
const sessions = days.map((_, i) =>
  Math.round((8200 + i * 95) * (i % 7 === 5 || i % 7 === 6 ? 0.72 : 1) * (1 + Math.sin(i * 1.7) * 0.06)),
)

export default function Basic() {
  return (
    <LineChart labels={days} series={[{ name: 'Sessions', values: sessions }]} title="Sessions per day, November" />
  )
}
