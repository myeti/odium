<script lang="ts">
export const meta = {
  title: 'Formats',
  description:
    'format turns the values into text everywhere: the center’s total, the legend, the tooltips and the data table.',
}
</script>

<script setup lang="ts">
import { DonutChart } from '@odium-ui/vue'

const euros = new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR', notation: 'compact' })
const budget = [
  { label: 'Engineering', value: 1840000 },
  { label: 'Sales', value: 920000 },
  { label: 'Marketing', value: 610000 },
  { label: 'Operations', value: 380000 },
  { label: 'Support', value: 240000 },
]
</script>

<template>
  <DonutChart
    :items="budget"
    :format="(v) => euros.format(v)"
    title="Budget by department"
    total-label="Annual budget"
  />
</template>
