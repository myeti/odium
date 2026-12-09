<script setup lang="ts">
// A list of NotificationItems, or of NotificationGroups (nested lists).
import Heading from '../heading/Heading.vue'

defineOptions({ name: 'OdNotificationList' })

defineProps<{
  title?: string
  // The list's accessible name; defaults to the title.
  label?: string
}>()
</script>

<template>
  <div class="notification-list">
    <Heading v-if="title || $slots.actions" class="notification-list_header" :level="3" :title="title">
      <template v-if="$slots.actions" #right><slot name="actions" /></template>
    </Heading>
    <!-- role="list": `list-style: none` removes the semantics in Safari. -->
    <ul class="notification-list_items" role="list" :aria-label="label || title">
      <slot />
    </ul>
  </div>
</template>
