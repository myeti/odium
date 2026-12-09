<script lang="ts">
export const meta = {
  title: 'Footer',
  description:
    "The footer slot is separated by a rule and aligned to the end: the panel's actions, usually small buttons.",
  bare: true,
}
</script>

<script setup lang="ts">
import { Download, RefreshCw } from '@lucide/vue'
import { Button, Panel } from '@odium-ui/vue'
</script>

<template>
  <Panel title="Monthly report" subtitle="Generated this morning">
    <p class="text muted">Revenue, churn and new customers for the past month.</p>
    <template #footer>
      <Button small soft :icon-left="RefreshCw">Refresh</Button>
      <Button small main plain :icon-left="Download">Export</Button>
    </template>
  </Panel>
</template>
