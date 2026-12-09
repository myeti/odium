<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'A pie with a hole: the center shows the total under total-label, or the share and label of the hovered or focused slice.',
}
</script>

<script setup lang="ts">
import { DonutChart } from '@odium-ui/vue'

const budget = [
  { label: 'Engineering', value: 1840000 },
  { label: 'Sales', value: 920000 },
  { label: 'Marketing', value: 610000 },
  { label: 'Operations', value: 380000 },
  { label: 'Support', value: 240000 },
]
</script>

<template>
  <DonutChart :items="budget" title="Budget by department" total-label="Annual budget" />
</template>
