<script setup lang="ts">
// role="list": Safari drops the list semantics with `list-style: none`.
defineOptions({ name: 'OdList' })

defineProps<{ divided?: boolean; interactive?: boolean; compact?: boolean }>()
</script>

<template>
  <ul class="list" :class="{ divided, interactive, compact }" role="list">
    <slot />
  </ul>
</template>
