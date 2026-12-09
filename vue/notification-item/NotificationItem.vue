<script setup lang="ts">
// A <li> in a NotificationList or NotificationGroup. With `to`, everything but
// the actions is a link (RouterLink when vue-router is installed).
import type { Component } from 'vue'
import Link from '../_internal/Link.vue'
import Media from '../_internal/Media.vue'

defineOptions({ name: 'OdNotificationItem' })

const props = withDefaults(
  defineProps<{
    title: string
    // Replaced by the default slot (phrasing content).
    message?: string
    // Displayed time ("5 min ago"), and its machine-readable value (ISO 8601).
    time?: string
    datetime?: string
    // Image URL, shown round.
    avatar?: string
    // Icon (a string is an image URL), when there's no avatar.
    icon?: string | Component
    to?: string | object
    // Unread.
    new?: boolean
    // Stripe in the tone on the inline-start.
    important?: boolean
    // Style (of the stripe).
    main?: boolean
    success?: boolean
    warn?: boolean
    danger?: boolean
    // Announced before the title of a new item.
    newLabel?: string
  }>(),
  { newLabel: 'New' },
)
</script>

<template>
  <li class="notification-item" :class="{ new: props.new, important, main, success, warn, danger }">
    <Link :to="to" class="notification-item_main">
      <span v-if="avatar || icon || $slots.media" class="notification-item_media">
        <slot name="media">
          <img v-if="avatar" :src="avatar" alt="" />
          <Media v-else-if="icon" :src="icon" />
        </slot>
      </span>
      <span class="notification-item_text">
        <span class="notification-item_title"
          ><span v-if="props.new" class="notification-item_new">{{ newLabel }}</span> {{ title }}</span
        >
        <span v-if="message || $slots.default" class="notification-item_message"
          ><slot>{{ message }}</slot></span
        >
        <time v-if="time" class="notification-item_time" :datetime="datetime">{{ time }}</time>
      </span>
      <span v-if="props.new" class="notification-item_dot" aria-hidden="true" />
    </Link>
    <div v-if="$slots.actions" class="notification-item_actions">
      <slot name="actions" />
    </div>
  </li>
</template>
