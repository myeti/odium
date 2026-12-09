<script lang="ts">
export const meta = {
  title: 'Indeterminate',
  description:
    'Without a value, a stripe moves along the bar: the task is running but its progress is unknown. A pulse under reduced motion.',
}
</script>

<script setup lang="ts">
import { ProgressBar } from '@odium-ui/vue'
</script>

<template>
  <ProgressBar label="Preparing the export…" />
  <ProgressBar small aria-label="Loading" />
</template>
