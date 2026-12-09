<script lang="ts">
export const meta = {
  title: 'Row',
  description: '.row lays the items in a row, 0.5rem apart (space-s), centered vertically, wrapping when narrow.',
}
</script>

<script setup lang="ts">
import { Tag } from '@odium-ui/vue'

const tags = ['Design', 'Vue', 'React', 'Accessibility', 'RTL', 'Dark theme', 'Charts', 'Forms']
</script>

<template>
  <div class="stack row">
    <Tag v-for="tag in tags" :key="tag" soft>{{ tag }}</Tag>
  </div>
</template>
