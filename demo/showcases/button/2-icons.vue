<script lang="ts">
export const meta = {
  title: 'Icons',
  description:
    'An icon before or after the text, as far from the edge as from the top and bottom. With an icon only, the button is square and needs an aria-label.',
}
</script>

<script setup lang="ts">
import { ArrowRight, Download, Plus, Settings, Trash2 } from '@lucide/vue'
import { Button } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Button main plain :icon-left="Plus">New report</Button>
    <Button :icon-right="ArrowRight">Continue</Button>
    <Button soft :icon-left="Download" :icon-right="ArrowRight">Export</Button>
    <Button aria-label="Settings" :icon-left="Settings" />
    <Button danger soft aria-label="Delete" :icon-left="Trash2" />
  </div>
</template>
