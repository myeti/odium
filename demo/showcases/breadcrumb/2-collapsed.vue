<script lang="ts">
export const meta = {
  title: 'Collapsed',
  description:
    'Beyond max items (4 by default), the trail shows the first item, a "…" button and the last max - 1. The button reveals the middle items and moves the focus to the first of them.',
}
</script>

<script setup lang="ts">
import { House } from '@lucide/vue'
import { Breadcrumb } from '@odium-ui/vue'

const items = [
  { label: 'Home', to: '/', icon: House },
  { label: 'Workspaces', to: '/styleguide/navigation' },
  { label: 'Acme Corporation', to: '/styleguide/navigation' },
  { label: 'Projects', to: '/styleguide/navigation' },
  { label: 'Website redesign', to: '/styleguide/navigation' },
  { label: 'Launch checklist' },
]
</script>

<template>
  <Breadcrumb :items="items" />
  <Breadcrumb :items="items" :max="3" />
</template>
