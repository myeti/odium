<script lang="ts">
export const meta = {
  title: 'Trail',
  description:
    'From the root to the current page: items with a route are links, the last one is the current page. The first item can have an icon.',
}
</script>

<script setup lang="ts">
import { House } from '@lucide/vue'
import { Breadcrumb } from '@odium-ui/vue'
</script>

<template>
  <Breadcrumb
    :items="[
      { label: 'Home', to: '/', icon: House },
      { label: 'Navigation', to: '/styleguide/navigation' },
      { label: 'Breadcrumb' },
    ]"
  />
</template>
