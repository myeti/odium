<script lang="ts">
export const meta = {
  title: 'In any text',
  description: 'Its size follows the text around it, in a hint as in a title, and it keeps the text color.',
}
</script>

<script setup lang="ts">
// Markup only: nothing to import.
</script>

<template>
  <p class="text strong">The <code>small</code> prop</p>
  <p class="text muted small">Set <code>small</code> on a Toolbar to size every control inside it.</p>
  <p class="text muted xsmall">Default: <code>false</code>.</p>
</template>
