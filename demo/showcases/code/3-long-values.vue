<script lang="ts">
export const meta = {
  title: 'Long values',
  description: 'A long value wraps inside the line rather than overflowing its container.',
}
</script>

<script setup lang="ts">
// Markup only: nothing to import.
</script>

<template>
  <p>
    The tint behind selected items is <code>--od-color-primary-soft</code>, derived from
    <code>oklch(from var(--od-color-primary) l c h / 0.16)</code>; breakpoints come from
    <code>@include od.up(tablet) { … }</code>.
  </p>
</template>
