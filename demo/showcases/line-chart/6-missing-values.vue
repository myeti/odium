<script lang="ts">
export const meta = {
  title: 'Missing values',
  description:
    'null means no data and breaks the line, here a monitoring outage at 14:00–15:00. A value between two gaps has no line to draw: it shows as a dot, like p99 at 13:00.',
}
</script>

<script setup lang="ts">
import { LineChart } from '@odium-ui/vue'

const hours = Array.from({ length: 24 }, (_, h) => `${String(h).padStart(2, '0')}:00`)
const p50 = [42, 41, 40, 39, 40, 43, 48, 55, 61, 64, 66, 65, 63, 64, 67, 66, 62, 58, 54, 50, 47, 45, 44, 43]
const outage = (i: number) => i === 14 || i === 15
const latency = [
  { name: 'p50', values: p50 },
  { name: 'p95', values: p50.map((v, i) => (outage(i) ? null : Math.round(v * 2.4 + (i % 5) * 6))) },
  { name: 'p99', values: p50.map((v, i) => (outage(i) || i === 12 ? null : Math.round(v * 4.1 + (i % 3) * 18))) },
]
</script>

<template>
  <LineChart
    :labels="hours"
    :series="latency"
    curve="linear"
    :format="(v) => `${v} ms`"
    title="API latency per hour"
    height="13rem"
  />
</template>
