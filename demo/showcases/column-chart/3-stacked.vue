<script lang="ts">
export const meta = {
  title: 'Grouped or stacked',
  description:
    'stacked piles the series per label, to compare totals and their parts; grouped compares the series with each other. Changing the data or the layout morphs the columns.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { ColumnChart, ToggleInput } from '@odium-ui/vue'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const revenue = [
  { name: 'Online', values: [48200, 51400, 56900, 54100, 61800, 66300, 63900, 59200, 68400, 72100, 79800, 91200] },
  { name: 'Retail', values: [31800, 29400, 33100, 35600, 34200, 36900, 38400, 37100, 35800, 39200, 42600, 51900] },
  { name: 'Partners', values: [12100, 13800, 12900, 15400, 17200, 16800, 18900, 17600, 19800, 21400, 22900, 24100] },
]
const layout = ref('stacked')
</script>

<template>
  <div class="stack row">
    <ToggleInput
      v-model="layout"
      aria-label="Layout"
      :options="[
        { label: 'Grouped', value: 'grouped' },
        { label: 'Stacked', value: 'stacked' },
      ]"
    />
  </div>
  <ColumnChart :labels="months" :series="revenue" :stacked="layout === 'stacked'" title="Revenue by channel, 2026" />
</template>
