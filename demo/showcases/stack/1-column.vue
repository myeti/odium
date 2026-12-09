<script lang="ts">
export const meta = {
  title: 'Column',
  description:
    'CSS only: .stack spaces its children 1rem apart (space-m) in a column, without margins. Every example of this styleguide is laid out with it.',
}
</script>

<script setup lang="ts">
import { Announcement, ProgressBar } from '@odium-ui/vue'
</script>

<template>
  <div class="stack">
    <p class="text">Storage used by the workspace.</p>
    <ProgressBar :value="72" label="Storage" show-value />
    <Announcement warn title="Almost full">Archive old reports to free some room.</Announcement>
  </div>
</template>
