<script lang="ts">
export const meta = {
  title: 'Breakpoints',
  description:
    'Mobile first, with three breakpoints for the page layout. Components adapt to their container instead, with container queries: a Grid collapses to one column in a narrow box, whatever the screen.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList } from '@odium-ui/vue'

const breakpoints = [
  { name: 'mobile', value: '0 — phones: the main menu is a drawer' },
  { name: 'tablet', value: '48rem (768px at the browser default)' },
  { name: 'desktop', value: '64rem (1024px at the browser default)' },
]
</script>

<template>
  <DescriptionList inline divided>
    <DescriptionItem v-for="breakpoint in breakpoints" :key="breakpoint.name" :value="breakpoint.value">
      <template #label>
        <code>{{ breakpoint.name }}</code>
      </template>
    </DescriptionItem>
  </DescriptionList>
  <!-- demo -->
  <p class="text muted small">
    In media queries, rem follows the browser's font size, not the density. In SCSS:
    <code>@include od.up(tablet)</code>, <code>od.down(…)</code>, <code>od.between(…)</code>.
  </p>
  <!-- /demo -->
</template>
