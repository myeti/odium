<script setup lang="ts">
// The whole card is one link (`to`) or button: a single, large target.
import type { Component } from 'vue'
import Icon from '../_internal/Icon.vue'
import Link from '../_internal/Link.vue'
import Media from '../_internal/Media.vue'

defineOptions({ name: 'OdActionCard' })

defineProps<{
  title: string
  description?: string
  icon?: string | Component
  to?: string | object
  disabled?: boolean
  // Style of the icon.
  main?: boolean
  danger?: boolean
  warn?: boolean
  success?: boolean
  invert?: boolean
}>()
</script>

<template>
  <!-- A disabled link has no route: it renders as a disabled button. -->
  <Link
    :to="disabled ? undefined : to"
    fallback="button"
    class="action-card"
    :class="{ main, danger, warn, success, invert }"
    :disabled="disabled || undefined"
  >
    <span v-if="icon || $slots.icon" class="action-card_icon">
      <slot name="icon"><Media v-if="icon" :src="icon" /></slot>
    </span>
    <span class="action-card_text">
      <span class="action-card_title">{{ title }}</span>
      <span v-if="description" class="action-card_description">{{ description }}</span>
    </span>
    <span class="action-card_arrow"><Icon name="chevronRight" /></span>
  </Link>
</template>
