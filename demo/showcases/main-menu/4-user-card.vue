<script lang="ts">
export const meta = {
  title: 'UserCard',
  description:
    "The menu's footer: the signed-in user, with their initials or a picture. With a route, the whole card is a link (to the profile, say). Retracted, only the avatar remains.",
}
</script>

<script setup lang="ts">
import { Grid, GridItem, UserCard } from '@odium-ui/vue'

// A picture as inline SVG: no network images in the demo.
const picture =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#3ccf8e"/><stop offset="1" stop-color="#5ccfe6"/></linearGradient></defs><rect width="1" height="1" fill="url(#g)"/></svg>',
  )
</script>

<template>
  <Grid :cols="3">
    <GridItem><UserCard username="Ada Lovelace" /></GridItem>
    <GridItem><UserCard username="Grace Hopper" email="grace@acme.dev" to="/profile" /></GridItem>
    <GridItem><UserCard username="Margaret Hamilton" email="margaret@acme.dev" :avatar="picture" /></GridItem>
  </Grid>
</template>
