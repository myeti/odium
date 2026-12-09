<script lang="ts">
export const meta = {
  title: 'Long labels',
  description: 'A label longer than --od-breadcrumb-max-width (15rem) is truncated; on narrow screens the trail wraps.',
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
      { label: 'Website redesign and the new documentation portal', to: '/styleguide/navigation' },
      { label: 'Launch checklist for the public website and the documentation' },
    ]"
  />
</template>
