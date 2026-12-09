<script setup lang="ts">
// An item of a NotificationList holding a nested list, named by its label.
import { useId } from 'vue'

defineOptions({ name: 'OdNotificationGroup' })

defineProps<{ label: string }>()

const id = useId()
</script>

<template>
  <li class="notification-group">
    <div :id="id" class="notification-group_label">{{ label }}</div>
    <ul class="notification-group_items" role="list" :aria-labelledby="id">
      <slot />
    </ul>
  </li>
</template>
