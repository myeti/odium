<script lang="ts">
export const meta = {
  title: 'Gaps in practice',
  description:
    'Layouts take their gaps from the scale, not from margins: a .stack is m apart in a column and s in a row, one step down with .small and one up with .large.',
}
</script>

<script setup lang="ts">
import { Button, Tag } from '@odium-ui/vue'
</script>

<template>
  <div class="stack small">
    <p class="text strong">Order #1042</p>
    <p class="text muted small">Two items, shipped on Monday.</p>
  </div>
  <div class="stack row">
    <Tag soft>Design</Tag>
    <Tag soft>Vue</Tag>
    <Tag soft>Accessibility</Tag>
  </div>
  <div class="stack row end">
    <Button soft>Cancel</Button>
    <Button main plain>Save</Button>
  </div>
  <!-- demo -->
  <p class="text muted small">
    A gap of its own: <code>--od-stack-gap</code>, set to a token. See Stack for every modifier.
  </p>
  <!-- /demo -->
</template>
