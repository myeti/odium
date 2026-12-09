<script setup lang="ts">
defineOptions({ name: 'OdGridItem' })

defineProps<{
  spanCols?: number
  spanRows?: number
  // Stays in view while the rest of the grid scrolls.
  sticky?: boolean
}>()
</script>

<template>
  <div
    class="grid-item"
    :class="{ sticky }"
    :style="{
      ...(spanCols && { '--od-grid-item-cols': spanCols }),
      ...(spanRows && { '--od-grid-item-rows': spanRows }),
    }"
  >
    <slot />
  </div>
</template>
