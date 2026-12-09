<script lang="ts">
export const meta = {
  title: 'Controlled',
  description:
    'v-model:open follows the open state, kept in sync with the element: open it from elsewhere, or react when the user does.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, Disclosure } from '@odium-ui/vue'

const open = ref(true)
</script>

<template>
  <Disclosure v-model:open="open" title="Advanced settings" subtitle="For administrators">
    <p>Rate limits, IP allow-lists and API tokens.</p>
  </Disclosure>
  <div class="stack row">
    <Button small soft @click="open = !open">{{ open ? 'Close' : 'Open' }} from outside</Button>
    <span class="text muted small">Open: {{ open }}</span>
  </div>
</template>
