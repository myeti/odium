<script lang="ts">
export const meta = {
  title: 'Small',
  description:
    '2rem high, like small inputs: for toolbars, table rows and panel footers. Everything inside a small Toolbar is small too.',
}
</script>

<script setup lang="ts">
import { ArrowRight, Plus, Settings, Trash2 } from '@lucide/vue'
import { Button } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Button small>Small</Button>
    <Button small main plain :icon-left="Plus">New report</Button>
    <Button small soft :icon-right="ArrowRight">Continue</Button>
    <Button small aria-label="Settings" :icon-left="Settings" />
    <Button small round danger soft aria-label="Delete" :icon-left="Trash2" />
  </div>
</template>
