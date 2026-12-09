<script lang="ts">
export const meta = {
  title: 'Pills',
  description:
    'pills draws the tab list as a segmented control, like ToggleInput: for switching a view over the same data (a period, a layout).',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Tab, Tabs } from '@odium-ui/vue'

const period = ref('week')
</script>

<template>
  <Tabs v-model="period" pills label="Period">
    <Tab name="day" title="Day"><p>Revenue for today.</p></Tab>
    <Tab name="week" title="Week"><p>Revenue for this week.</p></Tab>
    <Tab name="month" title="Month" tag="new"><p>Revenue for this month.</p></Tab>
  </Tabs>
</template>
