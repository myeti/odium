<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'One series over time, as a smooth curve that never overshoots the data. Hovering snaps a crosshair to the nearest label and shows its value; plain lines zoom on their range instead of starting at 0.',
}
</script>

<script setup lang="ts">
import { LineChart } from '@odium-ui/vue'

const days = Array.from({ length: 30 }, (_, i) => `Nov ${i + 1}`)
// A weekly rhythm (quieter weekends) on a growing trend.
const sessions = days.map((_, i) =>
  Math.round((8200 + i * 95) * (i % 7 === 5 || i % 7 === 6 ? 0.72 : 1) * (1 + Math.sin(i * 1.7) * 0.06)),
)
</script>

<template>
  <LineChart :labels="days" :series="[{ name: 'Sessions', values: sessions }]" title="Sessions per day, November" />
</template>
