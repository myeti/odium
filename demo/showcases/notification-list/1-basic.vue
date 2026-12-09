<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'Notifications under a title: an icon or an avatar, a title, the time and a message, two lines at most. With to, the whole item is a link. The list has no surface: put it in a Panel or a Popover.',
}
</script>

<script setup lang="ts">
import { CreditCard, Download, UserPlus } from '@lucide/vue'
import { NotificationItem, NotificationList } from '@odium-ui/vue'

// A demo avatar: initials on a color, as a data URI (no network).
const face = (initials: string, color: string) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="${color}"/>` +
      `<text x="20" y="25" fill="#fff" font-family="system-ui,sans-serif" font-size="15" font-weight="600" text-anchor="middle">${initials}</text></svg>`,
  )
</script>

<template>
  <NotificationList title="Notifications">
    <NotificationItem
      title="Export ready"
      message="Revenue — Q4 2026.csv (2.4 MB) is ready to download."
      time="3 h"
      datetime="2026-12-08T07:12"
      :icon="Download"
      :to="{ hash: '#basic' }"
    />
    <NotificationItem
      title="Omar Haddad commented on “Churn by cohort”"
      message="The March cohort looks off — are trials counted twice? Could you check the join on subscriptions before Friday’s review?"
      time="18:40"
      datetime="2026-12-07T18:40"
      :avatar="face('OH', '#1f8a70')"
      :to="{ hash: '#basic' }"
    />
    <NotificationItem
      title="Payment received"
      message="Invoice #2026-114 was paid by Acme Corp."
      time="Dec 2"
      datetime="2026-12-02"
      :icon="CreditCard"
    />
    <NotificationItem title="New member" time="Nov 28" datetime="2026-11-28" :icon="UserPlus">
      <strong>Sam Lee</strong> joined the Analytics team.
    </NotificationItem>
  </NotificationList>
</template>
