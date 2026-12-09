<script lang="ts">
export const meta = {
  title: 'Negative values',
  description: 'The axis covers negative values, and a stronger line marks the 0 baseline when it is in range.',
}
</script>

<script setup lang="ts">
import { LineChart } from '@odium-ui/vue'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const temperatures = [
  { name: 'Montréal', values: [-10.2, -8.1, -2.4, 6.1, 13.4, 18.6, 21.2, 20.1, 15.5, 8.4, 2.1, -6.3] },
  { name: 'Paris', values: [5.0, 5.6, 8.8, 11.6, 15.2, 18.4, 20.6, 20.4, 16.9, 12.9, 8.3, 5.5] },
]
</script>

<template>
  <LineChart
    :labels="months"
    :series="temperatures"
    :format="(v) => `${v} °C`"
    title="Average temperature per month"
    height="12rem"
  />
</template>
