<script lang="ts">
export const meta = {
  title: 'Links and disabled',
  description:
    "A button with a route is a link. Disabled, it can't be clicked; a disabled link renders as a disabled button.",
}
</script>

<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { Button } from '@odium-ui/vue'
</script>

<template>
  <!-- demo -->
  <p class="text muted small">
    <code>to</code> makes it a link: a <code>RouterLink</code> when vue-router is installed.
  </p>
  <!-- /demo -->
  <div class="stack row">
    <Button to="/styleguide/actions/toolbar" invert soft :icon-right="ArrowRight">Go to Toolbar</Button>
    <Button main plain disabled>Disabled</Button>
    <Button to="/styleguide/actions/toolbar" soft disabled>Disabled link</Button>
  </div>
</template>
