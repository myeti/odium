<script setup lang="ts">
defineOptions({ name: 'OdNav' })

withDefaults(defineProps<{ label?: string }>(), { label: 'Main navigation' })
</script>

<template>
  <nav class="nav" :aria-label="label">
    <ul class="nav_list">
      <slot />
    </ul>
  </nav>
</template>
