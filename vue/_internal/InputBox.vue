<script setup lang="ts">
// The `.input` box shared by every control:
//   [left] [icon] [main] [right] [extra]
// `extra` holds built-in addons (stepper, reveal toggle, select arrow…), at
// the edge.
import type { Component } from 'vue'
import Media from './Media.vue'

defineProps<{ icon?: string | Component; valid?: boolean; invalid?: boolean; disabled?: boolean; bare?: boolean }>()
</script>

<template>
  <div class="input" :class="{ valid, invalid, disabled, bare }">
    <span v-if="$slots.left" class="input_left"><slot name="left" /></span>
    <span v-if="icon" class="input_icon"><Media :src="icon" /></span>
    <div class="input_main"><slot /></div>
    <span v-if="$slots.right" class="input_right"><slot name="right" /></span>
    <slot name="extra" />
  </div>
</template>
