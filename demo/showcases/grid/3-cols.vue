<script lang="ts">
export const meta = {
  title: 'Fewer columns',
  description:
    'cols sets the number of columns: with 3 or 4, items of one column each make equal tiles without counting spans. The gap is the --od-grid-gap custom property.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Grid, GridItem, Panel } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="3">
    <GridItem v-for="n in 3" :key="n"><Panel>1 of 3</Panel></GridItem>
  </Grid>
  <Grid :cols="4" style="--od-grid-gap: var(--od-space-s)">
    <GridItem v-for="n in 4" :key="n"><Panel>1 of 4, small gap</Panel></GridItem>
  </Grid>
</template>
