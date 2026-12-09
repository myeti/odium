<script lang="ts">
export const meta = {
  title: 'Caption',
  description:
    'The author, the source, both or neither: without them there is no caption. cite gives the URL of the source, for the blockquote cite attribute (not shown).',
}
</script>

<script setup lang="ts">
import { Quote } from '@odium-ui/vue'
</script>

<template>
  <Quote author="Grace Hopper">The most dangerous phrase in the language is "We've always done it this way."</Quote>
  <Quote source="Design guidelines" cite="https://example.com/guidelines">
    Never use color alone to convey a meaning.
  </Quote>
  <Quote>Ship small, ship often.</Quote>
</template>
