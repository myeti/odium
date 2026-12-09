<script setup lang="ts">
// Controls at the start (default slot), actions at the end (`end` slot).
// Named with `label`, it's a group for assistive technology. Not an ARIA
// `toolbar`: its controls stay in the Tab order (inputs need the arrow keys).
defineOptions({ name: 'OdToolbar' })

defineProps<{ label?: string; small?: boolean }>()
</script>

<template>
  <div class="toolbar" :class="{ small }" :role="label ? 'group' : undefined" :aria-label="label">
    <div v-if="$slots.default" class="toolbar_start"><slot /></div>
    <div v-if="$slots.end" class="toolbar_end"><slot name="end" /></div>
  </div>
</template>
