<script lang="ts">
export const meta = {
  title: 'Tones and bands',
  description:
    'The styles of Button: a style colors the title; soft makes the heading a tinted band, plain a solid one. Here the room around the headings is removed through their custom properties, so the stack spaces them.',
}
</script>

<script setup lang="ts">
import { Heading } from '@odium-ui/vue'
</script>

<template>
  <div class="stack" style="--od-heading-space-before: 0; --od-heading-space-after: 0">
    <Heading main title="Main" subtitle="A colored title" />
    <Heading danger title="Danger" />
    <Heading main soft title="Main, soft" subtitle="A tinted band" />
    <Heading success soft title="Success, soft" />
    <Heading warn plain title="Warn, plain" subtitle="A solid band" />
    <Heading invert plain title="Invert, plain" />
  </div>
</template>
