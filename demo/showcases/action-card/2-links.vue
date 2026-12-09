<script lang="ts">
export const meta = {
  title: 'Links',
  description:
    'With a route, the card is a link (a RouterLink with vue-router): to go somewhere rather than do something.',
  bare: true,
}
</script>

<script setup lang="ts">
import { UserRound, Users } from '@lucide/vue'
import { ActionCard, Grid, GridItem } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <ActionCard title="Customers" description="Every account and its plan." :icon="Users" to="/customers" />
    </GridItem>
    <GridItem>
      <ActionCard title="Your profile" description="Name, picture and notifications." :icon="UserRound" to="/profile" />
    </GridItem>
  </Grid>
</template>
