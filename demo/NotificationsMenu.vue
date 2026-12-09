<script setup lang="ts">
// The header's notifications: a Popover toggled by the bell, its unread count
// in a Badge floating on it (the trigger wrapper is its positioned parent).
import { Bell, CheckCheck } from '@lucide/vue'
import { Badge, Button, NotificationGroup, NotificationItem, NotificationList, Popover } from '@odium-ui/vue'
import { markAllRead, notificationGroups, unread } from './notifications'
</script>

<template>
  <Popover title="Notifications" label="Notifications" align="end">
    <template #trigger="{ props, open }">
      <Button
        soft
        v-bind="props"
        :aria-expanded="open"
        :aria-label="unread ? `Notifications, ${unread} unread` : 'Notifications'"
        :icon-left="Bell"
      />
      <Badge v-if="unread" danger plain floating :count="unread" aria-hidden="true" />
    </template>
    <template #actions>
      <Button small soft :icon-left="CheckCheck" :disabled="!unread" @click="markAllRead">Mark all read</Button>
    </template>
    <NotificationList label="Notifications">
      <NotificationGroup v-for="group in notificationGroups" :key="group.label" :label="group.label">
        <NotificationItem
          v-for="n in group.items"
          :key="n.id"
          :title="n.title"
          :message="n.message"
          :time="n.time"
          :icon="n.icon"
          :to="n.to"
          :new="n.isNew"
          :important="n.important"
          :danger="n.danger"
          @click="n.isNew = false"
        />
      </NotificationGroup>
    </NotificationList>
  </Popover>
</template>
