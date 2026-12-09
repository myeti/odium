<script lang="ts">
export const meta = {
  title: 'Keyboard and accessibility',
  description:
    'The plot is one tab stop, an image named by title and described by description; a visually hidden table holds every value. Focus it and use the keys below: the values at the focused label are shown in a tooltip and announced.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList, LineChart } from '@odium-ui/vue'

const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const users = [
  { name: 'Active users', values: [8120, 8340, 8910, 9460, 10230, 11080] },
  { name: 'New users', values: [1210, 1180, 1420, 1590, 1730, 1960] },
]
</script>

<template>
  <LineChart
    :labels="months"
    :series="users"
    title="Users per month, second half of 2026"
    description="Active users grew every month, from 8,120 in July to 11,080 in December."
    height="12rem"
  />
  <DescriptionList inline>
    <DescriptionItem label="← →">Previous / next label, following the reading direction</DescriptionItem>
    <DescriptionItem label="↑ ↓">Highlight the next / previous series</DescriptionItem>
    <DescriptionItem label="Home End">First / last label</DescriptionItem>
    <DescriptionItem label="Escape">Hides the tooltip</DescriptionItem>
  </DescriptionList>
</template>
