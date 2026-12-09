<script lang="ts">
export const meta = {
  title: 'Header actions',
  description:
    'The actions slot puts buttons at the end of the header. The app header’s notifications are a popover like this one.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Bell, CheckCheck, Download, ServerCrash } from '@lucide/vue'
import { Button, NotificationItem, NotificationList, Popover } from '@odium-ui/vue'

const unread = ref(true)
</script>

<template>
  <div class="stack row">
    <Popover title="Notifications">
      <template #trigger="{ props, open }">
        <Button v-bind="props" :aria-expanded="open" soft aria-label="Notifications" :icon-left="Bell" />
      </template>
      <template #actions>
        <Button small soft :icon-left="CheckCheck" :disabled="!unread" @click="unread = false">Mark all read</Button>
      </template>
      <NotificationList label="Notifications">
        <NotificationItem
          title="API errors above threshold"
          message="5xx responses reached 4.2% on eu-west-1."
          time="2 min"
          :icon="ServerCrash"
          :new="unread"
        />
        <NotificationItem title="Export ready" message="Revenue — Q4 2026.csv" time="3 h" :icon="Download" />
      </NotificationList>
    </Popover>
  </div>
</template>
