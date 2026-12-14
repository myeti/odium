<script lang="ts">
export const meta = {
  title: 'Levels',
  description:
    'The level is the h1–h6 of the document outline and sets the size: xl for 2, l for 3, m below. Levels 2 and 3 divide a page and bring their own room; levels 4 to 6 have none.',
}
</script>

<script setup lang="ts">
import { Heading } from '@odium-ui/vue'
</script>

<template>
  <!-- demo -->
  <p class="text muted small">
    Level 1 (<code>xxl</code>) is the page's title, drawn by the PageHeader: headings in the page start at 2.
  </p>
  <!-- /demo -->
  <div>
    <Heading :level="2" title="Level 2" subtitle="A part of the page" />
    <Heading :level="3" title="Level 3" subtitle="A section of that part" />
    <Heading :level="4" title="Level 4" subtitle="A group inside a block: no room of its own" />
    <Heading :level="5" title="Level 5" />
    <Heading :level="6" title="Level 6" />
  </div>
</template>
