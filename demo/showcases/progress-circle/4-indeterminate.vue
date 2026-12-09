<script lang="ts">
export const meta = {
  title: 'Indeterminate',
  description: 'Without a value, the arc spins: progress unknown. A pulse under reduced motion.',
}
</script>

<script setup lang="ts">
import { ProgressCircle } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row large">
    <ProgressCircle size="small" aria-label="Loading" />
    <ProgressCircle aria-label="Loading" />
    <ProgressCircle size="large" aria-label="Loading" />
  </div>
</template>
