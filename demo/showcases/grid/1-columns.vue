<script lang="ts">
export const meta = {
  title: 'Spanning columns',
  description:
    'Twelve columns by default; each GridItem spans some of them. Below tablet, and in containers narrower than 36rem (a panel, a side column), the grid collapses to one column.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Grid, GridItem, Panel } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="12">
    <GridItem v-for="n in 4" :key="n" :span-cols="3"><Panel>span-cols 3</Panel></GridItem>
    <GridItem :span-cols="8"><Panel>span-cols 8</Panel></GridItem>
    <GridItem :span-cols="4"><Panel>span-cols 4</Panel></GridItem>
    <GridItem :span-cols="6"><Panel>span-cols 6</Panel></GridItem>
    <GridItem :span-cols="6"><Panel>span-cols 6</Panel></GridItem>
  </Grid>
</template>
