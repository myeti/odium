<script lang="ts">
export const meta = {
  title: 'Round',
  description: 'Fully rounded corners: pills, and circles for icon-only buttons.',
}
</script>

<script setup lang="ts">
import { Plus, Settings } from '@lucide/vue'
import { Button } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Button round>Round</Button>
    <Button round main soft :icon-left="Plus">New</Button>
    <Button round invert plain>Invert</Button>
    <Button round soft aria-label="Settings" :icon-left="Settings" />
  </div>
</template>
