<script setup lang="ts">
defineOptions({ name: 'OdList' })

defineProps<{ divided?: boolean; interactive?: boolean; compact?: boolean }>()
</script>

<template>
  <!-- role="list": Safari drops the list semantics with `list-style: none`. -->
  <ul class="list" :class="{ divided, interactive, compact }" role="list">
    <slot />
  </ul>
</template>
