<script setup lang="ts">
// Label / value pairs: a <dl> of DescriptionItems.
defineOptions({ name: 'OdDescriptionList' })

defineProps<{
  // Items laid in columns (one column on narrow containers).
  columns?: number
  // Each label beside its value.
  inline?: boolean
  // Rules between the items.
  divided?: boolean
}>()
</script>

<template>
  <dl
    class="description-list"
    :class="{ inline, divided }"
    :style="columns && columns > 1 ? { '--od-description-list-columns': columns } : undefined"
  >
    <slot />
  </dl>
</template>
