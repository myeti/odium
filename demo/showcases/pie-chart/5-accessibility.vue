<script lang="ts">
export const meta = {
  title: 'Keyboard and accessibility',
  description:
    'The pie is one tab stop, an image named by title and described by description; a visually hidden table lists every value and share. Focus it and use the keys below: the focused slice is shown in a tooltip and announced.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList, PieChart } from '@odium-ui/vue'

const devices = [
  { label: 'Desktop', value: 5820 },
  { label: 'Mobile', value: 3910 },
  { label: 'Tablet', value: 640 },
]
</script>

<template>
  <PieChart
    :items="devices"
    title="Sessions by device"
    description="Desktop brings more than half of the sessions, mobile more than a third."
  />
  <DescriptionList inline>
    <DescriptionItem label="→ ↓">Next slice</DescriptionItem>
    <DescriptionItem label="← ↑">Previous slice (← and → follow the reading direction)</DescriptionItem>
    <DescriptionItem label="Home End">First / last slice</DescriptionItem>
    <DescriptionItem label="Escape">Hides the tooltip</DescriptionItem>
  </DescriptionList>
</template>
