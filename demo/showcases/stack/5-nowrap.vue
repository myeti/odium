<script lang="ts">
export const meta = {
  title: 'No wrap',
  description: '.nowrap keeps a row on one line: an avatar beside a name, an icon beside its text.',
}
</script>

<script setup lang="ts">
import { Avatar } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row small nowrap">
    <Avatar name="Grace Hopper" decorative />
    <div>
      <p class="text strong">Grace Hopper</p>
      <p class="text muted xsmall">Rear admiral, computer scientist</p>
    </div>
  </div>
</template>
