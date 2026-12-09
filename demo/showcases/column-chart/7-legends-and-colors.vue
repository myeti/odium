<script lang="ts">
export const meta = {
  title: 'Legends and colors',
  description:
    'The legend shows with more than one series; legend forces or hides it. tone gives a series a style color when the value means it (errors in danger), color any CSS color or token. grid false removes the gridlines.',
}
</script>

<script setup lang="ts">
import { ColumnChart, Grid, GridItem } from '@odium-ui/vue'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const errors = [{ name: 'Failed jobs', values: [3, 7, 2, 12, 5], tone: 'danger' as const }]
const tickets = [
  { name: 'Opened', values: [42, 38, 51, 47, 33], tone: 'main' as const },
  { name: 'Target', values: [40, 40, 40, 40, 40], color: 'var(--od-color-border-strong)' },
]
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <ColumnChart :labels="days" :series="errors" legend title="Failed jobs per day" height="12rem" />
    </GridItem>
    <GridItem>
      <ColumnChart :labels="days" :series="tickets" :grid="false" title="Tickets opened vs target" height="12rem" />
    </GridItem>
  </Grid>
</template>
