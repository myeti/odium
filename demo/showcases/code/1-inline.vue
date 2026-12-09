<script lang="ts">
export const meta = {
  title: 'Inline code',
  description:
    'Not a component: the native code element is styled wherever it is, monospaced on a subtle tint. Nothing to import or add.',
}
</script>

<script setup lang="ts">
// Markup only: nothing to import.
</script>

<template>
  <p>
    Load the styles once with <code>@use '@odium-ui/sass';</code>, then import components from
    <code>@odium-ui/vue</code> or <code>@odium-ui/react</code>.
  </p>
</template>
