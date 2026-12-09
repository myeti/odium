<script lang="ts">
export const meta = {
  title: 'Item actions',
  description:
    'Buttons in an item’s actions slot sit outside its link, after it in the Tab order. Icon-only actions need an aria-label that names the notification.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { CreditCard, Download, Trash2, UserPlus } from '@lucide/vue'
import { Button, NotificationItem, NotificationList } from '@odium-ui/vue'

const removed = ref<string[]>([])
const remove = (title: string) => removed.value.push(title)
</script>

<template>
  <NotificationList title="Notifications">
    <NotificationItem
      v-if="!removed.includes('invite')"
      title="Léa Martin invited you to “Growth”"
      message="Join the workspace to see its dashboards."
      time="1 h"
      :icon="UserPlus"
      new
    >
      <template #actions>
        <Button small soft @click="remove('invite')">Decline</Button>
        <Button small main plain @click="remove('invite')">Join</Button>
      </template>
    </NotificationItem>
    <NotificationItem
      v-if="!removed.includes('export')"
      title="Export ready"
      message="Revenue — Q4 2026.csv is ready to download."
      time="3 h"
      :icon="Download"
      :to="{ hash: '#actions' }"
    >
      <template #actions>
        <Button small soft aria-label="Delete “Export ready”" :icon-left="Trash2" @click="remove('export')" />
      </template>
    </NotificationItem>
    <NotificationItem
      v-if="!removed.includes('payment')"
      title="Payment received"
      message="Invoice #2026-114 was paid by Acme Corp."
      time="Dec 2"
      :icon="CreditCard"
    >
      <template #actions>
        <Button small soft aria-label="Delete “Payment received”" :icon-left="Trash2" @click="remove('payment')" />
      </template>
    </NotificationItem>
  </NotificationList>
  <div v-if="removed.length" class="stack row">
    <Button small soft @click="removed = []">Restore</Button>
  </div>
</template>
