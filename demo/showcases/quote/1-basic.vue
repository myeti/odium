<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'A quotation with an accent on the inline start, and a caption: the author and the source (the work quoted, in a cite).',
}
</script>

<script setup lang="ts">
import { Quote } from '@odium-ui/vue'
</script>

<template>
  <Quote author="Dieter Rams" source="Ten principles for good design">
    Good design is as little design as possible. Less, but better — because it concentrates on the essential aspects.
  </Quote>
</template>
