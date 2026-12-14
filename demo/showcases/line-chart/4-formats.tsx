import { LineChart } from '@odium-ui/react'

const hours = Array.from({ length: 24 }, (_, h) => `${String(h).padStart(2, '0')}:00`)
const p50 = [42, 41, 40, 39, 40, 43, 48, 55, 61, 64, 66, 65, 63, 64, 67, 66, 62, 58, 54, 50, 47, 45, 44, 43]
const latency = [
  { name: 'p50', values: p50 },
  { name: 'p95', values: p50.map((v, i) => Math.round(v * 2.4 + (i % 5) * 6)) },
]

export default function Formats() {
  return (
    <LineChart
      labels={hours}
      series={latency}
      format={(v) => `${v} ms`}
      min={0}
      max={250}
      title="API latency per hour"
      height="12rem"
    />
  )
}
