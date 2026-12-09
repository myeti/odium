<script setup lang="ts">
defineOptions({ name: 'OdGrid' })

defineProps<{ cols?: number }>()
</script>

<template>
  <div class="grid" :style="cols ? { '--od-grid-cols': cols } : undefined">
    <slot />
  </div>
</template>
