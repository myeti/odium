<script lang="ts">
export const meta = {
  title: 'Columns by width',
  description:
    'span-cols-medium and span-cols-large change an item’s columns with the width of the grid’s container — 48rem and 64rem — not the screen’s. A span of 0 hides it there. Resize the window, or retract the menu: three columns when there is room, two below, stacked on phones.',
}
</script>

<script setup lang="ts">
import { Grid, GridItem, Panel } from '@odium-ui/vue'
</script>

<template>
  <Grid>
    <GridItem :span-cols="0" :span-cols-large="3">
      <Panel title="Folders" subtitle="Large containers only" />
    </GridItem>
    <GridItem :span-cols="5" :span-cols-large="4">
      <Panel title="List" subtitle="5 columns, then 4" />
    </GridItem>
    <GridItem :span-cols="7" :span-cols-large="5">
      <Panel title="Detail" subtitle="7 columns, then 5" />
    </GridItem>
  </Grid>
</template>
