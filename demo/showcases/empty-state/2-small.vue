<script lang="ts">
export const meta = {
  title: 'Small',
  description:
    'Less padding, a smaller icon and title, for tight places: a table body, a list, a popover. Everything but the title is optional.',
}
</script>

<script setup lang="ts">
import { SearchX } from '@lucide/vue'
import { EmptyState, Grid, GridItem } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <EmptyState small :icon="SearchX" title="No results" description="Try another word or remove a filter." />
    </GridItem>
    <GridItem>
      <EmptyState small title="You’re all caught up" />
    </GridItem>
  </Grid>
</template>
