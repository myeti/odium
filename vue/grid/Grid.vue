<script setup lang="ts">
defineOptions({ name: 'OdGrid' })

defineProps<{
  cols?: number
  // Takes the remaining height of a column (a screen page); rows share it.
  fill?: boolean
}>()
</script>

<template>
  <div class="grid" :class="{ fill }" :style="cols ? { '--od-grid-cols': cols } : undefined">
    <slot />
  </div>
</template>
