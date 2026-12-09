<script lang="ts">
export const meta = {
  title: 'Standalone',
  description:
    'Content shown or hidden by its title, on the native details element: an FAQ entry, advanced settings. A subtitle sums up the content; find in page opens it.',
}
</script>

<script setup lang="ts">
import { Disclosure } from '@odium-ui/vue'
</script>

<template>
  <Disclosure title="Can I export my dashboards?">
    <p>Yes: every panel exports to CSV and PNG, and whole dashboards to PDF.</p>
  </Disclosure>
  <Disclosure title="Data retention" subtitle="Currently one year">
    <p>Older data is aggregated by day, then deleted.</p>
  </Disclosure>
</template>
