<script lang="ts">
export const meta = {
  title: 'Formats',
  description:
    'format turns the values into text in the legend, the tooltips and the data table; shares are computed for you. value-label and share-label name the data table’s columns.',
}
</script>

<script setup lang="ts">
import { PieChart } from '@odium-ui/vue'

const euros = new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
const costs = [
  { label: 'Compute', value: 18420 },
  { label: 'Storage', value: 6310 },
  { label: 'Network', value: 3980 },
  { label: 'Support', value: 1500 },
]
</script>

<template>
  <PieChart
    :items="costs"
    :format="(v) => euros.format(v)"
    title="Cloud costs, November"
    value-label="Cost"
    share-label="Share of the bill"
  />
</template>
