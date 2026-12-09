<script lang="ts">
export const meta = {
  title: 'Header actions',
  description:
    'The header slot puts controls on the inline end of the title row: a view switch, a menu of actions. Icon-only buttons need an aria-label.',
  bare: true,
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { EllipsisVertical } from '@lucide/vue'
import { Button, Panel, ProgressBar, ToggleInput } from '@odium-ui/vue'

const period = ref('week')
</script>

<template>
  <Panel title="Revenue" subtitle="All regions">
    <template #header>
      <ToggleInput
        v-model="period"
        aria-label="Period"
        :options="[
          { label: 'Day', value: 'day' },
          { label: 'Week', value: 'week' },
          { label: 'Month', value: 'month' },
        ]"
      />
      <Button soft aria-label="More" :icon-left="EllipsisVertical" />
    </template>
    <ProgressBar :value="64" label="Goal for the period" show-value />
  </Panel>
</template>
