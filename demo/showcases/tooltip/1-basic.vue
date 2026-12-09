<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'A short description of a control, shown on hover (after a short delay) and at once on keyboard focus; Escape closes it. Wrap the trigger: it gets aria-describedby. Icon-only buttons still need an aria-label.',
}
</script>

<script setup lang="ts">
import { Copy, Settings } from '@lucide/vue'
import { Button, Tooltip } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Tooltip text="Copy to clipboard"><Button soft aria-label="Copy" :icon-left="Copy" /></Tooltip>
    <Tooltip text="Workspace settings"><Button soft aria-label="Settings" :icon-left="Settings" /></Tooltip>
    <Tooltip text="Starts the export in the background"><Button main plain>Export</Button></Tooltip>
  </div>
</template>
