import { LineChart } from '@odium-ui/react'

const days = Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`)
const sessions = (base: number, growth: number) =>
  days.map((_, i) =>
    Math.round((base + i * growth) * (i % 7 === 5 || i % 7 === 6 ? 0.72 : 1) * (1 + Math.sin(i * 1.7) * 0.06)),
  )
const traffic = [
  { name: 'November', values: sessions(8200, 95) },
  { name: 'October', values: sessions(7600, 40) },
]

export default function MultipleSeries() {
  return <LineChart labels={days} series={traffic} area title="Sessions per day, November vs October" />
}
