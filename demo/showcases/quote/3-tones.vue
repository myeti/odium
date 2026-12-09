<script lang="ts">
export const meta = {
  title: 'Tones',
  description: 'The accent takes the style, main by default: success for a testimonial, warn or danger for a caveat.',
}
</script>

<script setup lang="ts">
import { Quote } from '@odium-ui/vue'
</script>

<template>
  <Quote success author="Customer, Globex">The new dashboard cut our weekly reporting from hours to minutes.</Quote>
  <Quote warn author="Release notes">Exports larger than 10,000 rows now run in the background.</Quote>
  <Quote danger author="Security team">Never paste API keys in a support ticket.</Quote>
  <Quote invert author="Product team">Every screen answers one question.</Quote>
</template>
