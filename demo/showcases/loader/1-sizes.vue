<script lang="ts">
export const meta = {
  title: 'Sizes',
  description:
    'Inline, in the current text color: small, medium (default) or large. Render it when loading starts (v-if) so it is announced, and remove it when done.',
}
</script>

<script setup lang="ts">
import { Badge, Loader } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Loader size="small" />
    <Loader />
    <Loader size="large" />
    <Badge success><Loader size="small" /> Syncing</Badge>
  </div>
</template>
