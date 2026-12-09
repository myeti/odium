<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'One series over categories. The chart fills its container’s width; the value axis gets rounded ticks from 0, and the category labels are thinned when they would overlap, as with these 24 hours.',
}
</script>

<script setup lang="ts">
import { ColumnChart } from '@odium-ui/vue'

const hours = Array.from({ length: 24 }, (_, h) => `${String(h).padStart(2, '0')}:00`)
const requests = [
  412, 288, 201, 164, 158, 197, 486, 1240, 2380, 2910, 3120, 3040, 2760, 2980, 3210, 3150, 2870, 2410, 1890, 1520, 1210,
  980, 760, 540,
]
</script>

<template>
  <ColumnChart :labels="hours" :series="[{ name: 'Requests', values: requests }]" title="API requests per hour" />
</template>
