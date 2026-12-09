<script lang="ts">
export const meta = {
  title: 'Picture',
  description:
    "avatar takes an image URL; without it, the card shows the name's initials. The avatar is decorative: the name is the card's title.",
  bare: true,
}
</script>

<script setup lang="ts">
import { Grid, GridItem, ProfileCard } from '@odium-ui/vue'

// A picture as inline SVG: no network images in the demo.
const picture =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#f5b544"/><stop offset="1" stop-color="#ff8585"/></linearGradient></defs><rect width="1" height="1" fill="url(#g)"/></svg>',
  )
</script>

<template>
  <Grid :cols="3">
    <GridItem><ProfileCard name="Katherine Johnson" role="Research mathematician" :avatar="picture" /></GridItem>
    <GridItem><ProfileCard name="Dorothy Vaughan" role="Programming lead" /></GridItem>
  </Grid>
</template>
