<script setup lang="ts">
// A <button type="button"> (pass `type="submit"` in forms), or a link with
// `to` — a RouterLink when vue-router is installed.
import type { Component } from 'vue'
import Link from '../_internal/Link.vue'
import Media from '../_internal/Media.vue'

defineOptions({ name: 'OdButton' })

defineProps<{
  to?: string | object
  iconLeft?: string | Component
  iconRight?: string | Component
  disabled?: boolean
  // Style.
  main?: boolean
  danger?: boolean
  warn?: boolean
  success?: boolean
  invert?: boolean
  // Appearance.
  plain?: boolean
  soft?: boolean
  // Corners.
  round?: boolean
  // Size.
  small?: boolean
}>()
</script>

<template>
  <!-- A disabled link has no route: it renders as a disabled button. -->
  <Link
    :to="disabled ? undefined : to"
    fallback="button"
    class="button"
    :class="{ main, danger, warn, success, invert, plain, soft, round, small }"
    :disabled="disabled || undefined"
  >
    <span v-if="iconLeft || $slots.left" class="button_icon">
      <slot name="left"><Media v-if="iconLeft" :src="iconLeft" /></slot>
    </span>
    <span v-if="$slots.default" class="button_label"><slot /></span>
    <span v-if="iconRight || $slots.right" class="button_icon">
      <slot name="right"><Media v-if="iconRight" :src="iconRight" /></slot>
    </span>
  </Link>
</template>
