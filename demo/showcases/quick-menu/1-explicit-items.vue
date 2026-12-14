<script lang="ts">
export const meta = {
  title: 'Explicit items',
  description:
    "Links to sections by their ids; the section being read is marked on the rail as you scroll, and a click scrolls to it below the sticky page header. These point to this page's examples.",
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { QuickMenu } from '@odium-ui/vue'

// The ids of this page's example panels.
const items = [
  { id: 'explicit-items', label: 'Explicit items' },
  { id: 'levels', label: 'Levels' },
  { id: 'collected', label: 'Collected headings' },
]
const last = ref('none')
</script>

<template>
  <QuickMenu :items="items" title="Examples" @navigate="last = $event" />
  <!-- demo -->
  <p class="text muted small">Last clicked: {{ last }}</p>
  <!-- /demo -->
  <!-- demo -->
  <p class="text muted small">
    From <code>desktop</code> up, every page of this styleguide has one in the Page's aside, collecting its examples
    (<code>selector="[data-quick-menu-label]"</code>).
  </p>
  <!-- /demo -->
</template>
