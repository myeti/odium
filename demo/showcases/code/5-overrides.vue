<script lang="ts">
export const meta = {
  title: 'Overrides',
  description:
    'The rule has zero specificity, so any class overrides it. Code inside a pre, a block of code, is left alone: use a CodeBlock.',
}
</script>

<script setup lang="ts">
// Markup only: nothing to import.
</script>

<template>
  <p>
    A muted value: <code class="text muted">null</code>, a fixed size: <code class="text xsmall">--od-stack-gap</code>.
  </p>
</template>
