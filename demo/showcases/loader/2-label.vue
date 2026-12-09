<script lang="ts">
export const meta = {
  title: 'Label',
  description:
    'label shows a text next to the spinner and names it. Without one, loading-label is the name read by screen readers: Loading… by default.',
}
</script>

<script setup lang="ts">
import { Loader } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row large">
    <Loader label="Fetching data…" />
    <Loader size="small" label="Refreshing" />
    <Loader loading-label="Loading the invoices…" />
  </div>
</template>
