<script lang="ts">
export const meta = {
  title: 'Custom center and thickness',
  description:
    'The default slot replaces the center’s content; donut-chart_total and donut-chart_total-label style it like the total. thickness sets the ring, as a share of the radius (0.3 by default).',
}
</script>

<script setup lang="ts">
import { DonutChart } from '@odium-ui/vue'

const tasks = [
  { label: 'Done', value: 68 },
  { label: 'In review', value: 14 },
  { label: 'To do', value: 18 },
]
</script>

<template>
  <DonutChart
    :items="tasks"
    :thickness="0.18"
    title="Sprint progress"
    description="68% of the tasks are done."
    size="10rem"
  >
    <span class="donut-chart_total">68%</span>
    <span class="donut-chart_total-label">done</span>
  </DonutChart>
</template>
