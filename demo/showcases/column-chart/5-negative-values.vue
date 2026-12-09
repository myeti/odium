<script lang="ts">
export const meta = {
  title: 'Negative values',
  description: 'Negative values hang from the 0 baseline, which always shows, even without the grid.',
}
</script>

<script setup lang="ts">
import { ColumnChart } from '@odium-ui/vue'

const weeks = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8']
const euros = new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR', notation: 'compact' })
const balance = [{ name: 'Net cash flow', values: [18400, 12100, -6300, 9800, -2100, 14600, 21900, 17300] }]
</script>

<template>
  <ColumnChart :labels="weeks" :series="balance" :format="(v) => euros.format(v)" title="Net cash flow per week" />
</template>
