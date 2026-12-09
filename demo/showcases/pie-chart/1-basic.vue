<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'Parts of a whole, best with 2 to 6 slices of clearly different sizes (compare close values with a ColumnChart). The legend lists each item with its value and share; hovering a slice or a legend entry brings it out.',
}
</script>

<script setup lang="ts">
import { PieChart } from '@odium-ui/vue'

const sources = [
  { label: 'Organic search', value: 48210 },
  { label: 'Direct', value: 27640 },
  { label: 'Referral', value: 14980 },
  { label: 'Social', value: 9120 },
  { label: 'Email', value: 5430 },
]
</script>

<template>
  <PieChart :items="sources" title="Sessions by traffic source" />
</template>
