<script lang="ts">
export const meta = {
  title: 'Scrolling body',
  description:
    'With scroll, the body scrolls inside a panel of bounded height (a screen page, a grid row) while the header and the footer stay. With fill, a panel takes the remaining height of a column.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Button, Grid, GridItem, Panel } from '@odium-ui/vue'
</script>

<template>
  <!-- A documented custom property: rows of a bounded height. -->
  <Grid :cols="2" :style="{ '--od-grid-row-height': '16rem' }">
    <GridItem>
      <Panel title="Release notes" subtitle="Scrolls inside" scroll>
        <div class="stack">
          <p v-for="n in 8" :key="n" class="text">Version 2.{{ 9 - n }} — fixes and improvements.</p>
        </div>
        <template #footer><Button small soft>Read all</Button></template>
      </Panel>
    </GridItem>
    <GridItem>
      <Panel title="Without scroll" subtitle="Grows with its content">
        <p class="text muted">Short content: nothing to scroll.</p>
      </Panel>
    </GridItem>
  </Grid>
</template>
