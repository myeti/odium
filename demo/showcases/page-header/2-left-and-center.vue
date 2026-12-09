<script lang="ts">
export const meta = {
  title: 'Left and center',
  description:
    'The left slot comes before the title (a back button), the center one is truly centered from tablet up (a view switch). Left and right follow the reading direction.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { ArrowLeft, Download } from '@lucide/vue'
import { Button, PageHeader, ToggleInput } from '@odium-ui/vue'

const period = ref('week')
</script>

<template>
  <PageHeader title="Analytics" subtitle="Last 30 days">
    <template #left>
      <Button soft round aria-label="Back" :icon-left="ArrowLeft" />
    </template>
    <template #center>
      <ToggleInput
        v-model="period"
        aria-label="Period"
        :options="[
          { label: 'Day', value: 'day' },
          { label: 'Week', value: 'week' },
          { label: 'Month', value: 'month' },
        ]"
      />
    </template>
    <template #right>
      <Button main plain :icon-left="Download">Export</Button>
    </template>
  </PageHeader>
</template>
