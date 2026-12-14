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
  <div class="stack">
    <Heading flush main title="Main" subtitle="A colored title" />
    <Heading flush danger title="Danger" />
    <Heading flush main soft title="Main, soft" subtitle="A tinted band" />
    <Heading flush success soft title="Success, soft" />
    <Heading flush warn plain title="Warn, plain" subtitle="A solid band" />
    <Heading flush invert plain title="Invert, plain" />
  </div>
</template>
