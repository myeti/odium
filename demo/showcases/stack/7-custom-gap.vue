<script lang="ts">
export const meta = {
  title: 'Custom gap',
  description: 'Any other gap with --od-stack-gap, set to a spacing token.',
}
</script>

<script setup lang="ts">
import { Tag } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row" style="--od-stack-gap: var(--od-space-xl)">
    <Tag soft>space-xl</Tag>
    <Tag soft>apart</Tag>
    <Tag soft>in a row</Tag>
  </div>
</template>
