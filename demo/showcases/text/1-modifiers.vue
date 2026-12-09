<script lang="ts">
export const meta = {
  title: 'Modifiers',
  description:
    'CSS only: .text on any element removes its margin, and modifiers style secondary text. muted stays AA in both themes.',
}
</script>

<script setup lang="ts">
// Markup only: nothing to import.
</script>

<template>
  <div class="stack small">
    <p class="text">Body text: the page's size and color.</p>
    <p class="text strong">Strong: semibold, for a name or a figure.</p>
    <p class="text muted">Muted: a caption or a hint.</p>
    <p class="text small">Small: secondary details.</p>
    <p class="text xsmall">Extra small: the finest print.</p>
  </div>
</template>
