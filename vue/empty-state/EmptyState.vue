<script setup lang="ts">
// Nothing to show yet: an icon, a title, a description (or the default slot)
// and actions. The title isn't a heading, to keep the page outline intact.
import type { Component } from 'vue'
import Media from '../_internal/Media.vue'

defineOptions({ name: 'OdEmptyState' })

defineProps<{
  title?: string
  description?: string
  // Image URL or component (e.g. an icon).
  icon?: string | Component
  small?: boolean
}>()
</script>

<template>
  <div class="empty-state" :class="{ small }">
    <span v-if="icon" class="empty-state_icon"><Media :src="icon" /></span>
    <p v-if="title" class="empty-state_title">{{ title }}</p>
    <div v-if="description || $slots.default" class="empty-state_description">
      <slot>{{ description }}</slot>
    </div>
    <div v-if="$slots.actions" class="empty-state_actions">
      <slot name="actions" />
    </div>
  </div>
</template>
