<script lang="ts">
export const meta = {
  title: 'Many tabs',
  description:
    'The tab list never wraps: when it overflows, it scrolls sideways (keyboard, touch, trackpad), the focused tab scrolling into view.',
}
</script>

<script setup lang="ts">
import { Tab, Tabs } from '@odium-ui/vue'

const sections = [
  'Overview',
  'Revenue',
  'Customers',
  'Subscriptions',
  'Invoices',
  'Refunds',
  'Payouts',
  'Disputes',
  'Reports',
  'Settings',
]
</script>

<template>
  <Tabs label="Billing">
    <Tab v-for="section in sections" :key="section" :name="section" :title="section">
      <p>{{ section }}</p>
    </Tab>
  </Tabs>
</template>
