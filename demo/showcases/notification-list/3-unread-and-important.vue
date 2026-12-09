<script lang="ts">
export const meta = {
  title: 'Unread and important',
  description:
    'new marks an unread item: a dot, a bold title, and “New” read before it. important adds a stripe in a tone (main, success, warn, danger). Header actions, like Mark all read, go in the actions slot.',
}
</script>

<script setup lang="ts">
import { computed, reactive, type Component } from 'vue'
import { CheckCheck, Download, Rocket, ServerCrash, TriangleAlert } from '@lucide/vue'
import { Button, NotificationItem, NotificationList } from '@odium-ui/vue'

type Notification = {
  id: number
  title: string
  message: string
  time: string
  icon: Component
  new: boolean
  tone?: 'danger' | 'warn' | 'success'
}

const notifications = reactive<Notification[]>([
  {
    id: 1,
    title: 'API errors above threshold',
    message: '5xx responses reached 4.2% on eu-west-1 over the last 10 minutes.',
    time: '2 min',
    icon: ServerCrash,
    new: true,
    tone: 'danger',
  },
  {
    id: 2,
    title: 'Storage almost full',
    message: '92% of the workspace storage is used.',
    time: '1 h',
    icon: TriangleAlert,
    new: true,
    tone: 'warn',
  },
  {
    id: 3,
    title: 'Deployment succeeded',
    message: 'v2.4.0 is live on production.',
    time: '2 h',
    icon: Rocket,
    new: false,
    tone: 'success',
  },
  { id: 4, title: 'Export ready', message: 'Revenue — Q4 2026.csv', time: '3 h', icon: Download, new: true },
])

const unread = computed(() => notifications.filter((n) => n.new).length)
const markAllRead = () => notifications.forEach((n) => (n.new = false))
</script>

<template>
  <NotificationList :title="unread ? `Notifications (${unread} new)` : 'Notifications'" label="Notifications">
    <template #actions>
      <Button small soft :icon-left="CheckCheck" :disabled="!unread" @click="markAllRead">Mark all read</Button>
    </template>
    <NotificationItem
      v-for="n in notifications"
      :key="n.id"
      :title="n.title"
      :message="n.message"
      :time="n.time"
      :icon="n.icon"
      :new="n.new"
      :important="!!n.tone"
      :danger="n.tone === 'danger'"
      :warn="n.tone === 'warn'"
      :success="n.tone === 'success'"
    />
  </NotificationList>
</template>
