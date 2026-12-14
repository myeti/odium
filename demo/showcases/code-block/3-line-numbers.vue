<script lang="ts">
export const meta = {
  title: 'Line numbers',
  description:
    'For longer code, or code you refer to by line. The numbers are neither selectable nor copied. Beyond its maximum height (32rem), the block scrolls.',
}
</script>

<script setup lang="ts">
import { CodeBlock } from '@odium-ui/vue'

const scss = `@use '@odium-ui/sass' with (
  $themes: (dark, light),
  $default-theme: auto,
);

@use '@odium-ui/sass/tools' as od;

.my-widget {
  display: grid;
  gap: var(--od-space-m);

  @include od.up(tablet) {
    grid-template-columns: 1fr 1fr;
  }
}`
</script>

<template>
  <CodeBlock :code="scss" title="styles/app.scss" language="scss" line-numbers />
  <!-- demo -->
  <p class="text muted small">
    <code>--od-code-block-max-height</code> changes the maximum height; the block scrolls on both axes.
  </p>
  <!-- /demo -->
</template>
