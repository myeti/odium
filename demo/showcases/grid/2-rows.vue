<script lang="ts">
export const meta = {
  title: 'Spanning rows',
  description:
    'span-rows makes an item as tall as several rows: a main chart beside two smaller figures. Panels fill their cell, so the panels of a row share their height.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Grid, GridItem, Panel } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="12">
    <GridItem :span-cols="8" :span-rows="2">
      <Panel title="Revenue" subtitle="span-cols 8 · span-rows 2">
        <p class="text muted">As tall as the two panels beside it.</p>
      </Panel>
    </GridItem>
    <GridItem :span-cols="4"><Panel title="Active users" subtitle="span-cols 4" /></GridItem>
    <GridItem :span-cols="4"><Panel title="Conversion" subtitle="span-cols 4" /></GridItem>
  </Grid>
</template>
