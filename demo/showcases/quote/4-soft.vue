<script lang="ts">
export const meta = {
  title: 'Soft',
  description: 'soft adds a tinted background, to set a quote apart in a dense page: a testimonial, a highlight.',
}
</script>

<script setup lang="ts">
import { Quote } from '@odium-ui/vue'
</script>

<template>
  <Quote soft author="Customer, Initech" source="Case study">
    We replaced three internal tools with one dashboard, and nobody asked for the old ones back.
  </Quote>
  <Quote success soft author="Customer, Globex">
    The new dashboard cut our weekly reporting from hours to minutes.
  </Quote>
</template>
