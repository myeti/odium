<script setup lang="ts">
import { gridItemStyle } from '../../utils'

defineOptions({ name: 'OdGridItem' })

defineProps<{
  spanCols?: number
  spanRows?: number
  // Columns when the grid's container is at least 48rem / 64rem wide (each
  // inheriting the smaller). A span of 0 (any of the three) hides the item
  // at that width, where items sit side by side.
  spanColsMedium?: number
  spanColsLarge?: number
  // Stays in view while the rest of the grid scrolls.
  sticky?: boolean
}>()
</script>

<template>
  <div
    class="grid-item"
    :class="{ sticky }"
    :style="gridItemStyle({ cols: spanCols, rows: spanRows, medium: spanColsMedium, large: spanColsLarge })"
  >
    <slot />
  </div>
</template>
