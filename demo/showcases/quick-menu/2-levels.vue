<script lang="ts">
export const meta = {
  title: 'Levels',
  description:
    "An item's level (2 by default) indents it under the smallest level of the list: sections and their sub-sections.",
}
</script>

<script setup lang="ts">
import { QuickMenu } from '@odium-ui/vue'
</script>

<template>
  <QuickMenu
    title="Examples"
    :items="[
      { id: 'explicit-items', label: 'Explicit items', level: 2 },
      { id: 'levels', label: 'Levels', level: 3 },
      { id: 'collected', label: 'Collected headings', level: 3 },
    ]"
  />
</template>
