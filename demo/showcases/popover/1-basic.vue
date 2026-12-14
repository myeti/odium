<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'A panel anchored to its trigger: by default a Button with the label. A click outside, Escape or another popover closes it, and it comes right after the trigger in the Tab order.',
}
</script>

<script setup lang="ts">
import { Popover } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Popover label="About">
      <p class="text">Odium UI is a UI library for dashboards and back offices.</p>
    </Popover>
    <Popover label="Shortcuts" title="Keyboard shortcuts" subtitle="On every page">
      <p class="text"><code>⌘K</code> opens the command palette, <code>Escape</code> closes this popover.</p>
    </Popover>
  </div>
</template>
