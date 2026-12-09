<script lang="ts">
export const meta = {
  title: 'Multiple series',
  description:
    'Several series are grouped side by side, colored from the theme’s palette in order, with a legend. Hovering a legend entry highlights its series.',
}
</script>

<script setup lang="ts">
import { ColumnChart } from '@odium-ui/vue'

const quarters = ['Q1', 'Q2', 'Q3', 'Q4']
const revenue = [
  { name: 'Online', values: [156500, 182200, 191500, 243100] },
  { name: 'Retail', values: [94300, 106700, 111300, 133700] },
  { name: 'Partners', values: [38800, 49400, 56300, 68400] },
]
</script>

<template>
  <ColumnChart :labels="quarters" :series="revenue" title="Revenue by channel, 2026" />
</template>
