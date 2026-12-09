<script lang="ts">
export const meta = {
  title: 'Keyboard and accessibility',
  description:
    'As the PieChart: one tab stop, an image named by title and described by description, and a hidden data table. The center is part of the image, so it isn’t read on its own: say what it shows in description.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList, DonutChart } from '@odium-ui/vue'

const tickets = [
  { label: 'Resolved', value: 182 },
  { label: 'Open', value: 41 },
  { label: 'Waiting on customer', value: 23 },
]
</script>

<template>
  <DonutChart
    :items="tickets"
    title="Support tickets this week"
    description="246 tickets, 74% resolved."
    total-label="Tickets"
  />
  <DescriptionList inline>
    <DescriptionItem label="→ ↓">Next slice</DescriptionItem>
    <DescriptionItem label="← ↑">Previous slice (← and → follow the reading direction)</DescriptionItem>
    <DescriptionItem label="Home End">First / last slice</DescriptionItem>
    <DescriptionItem label="Escape">Hides the tooltip</DescriptionItem>
  </DescriptionList>
</template>
