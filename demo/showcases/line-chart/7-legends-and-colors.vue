<script lang="ts">
export const meta = {
  title: 'Legends and colors',
  description:
    'The legend shows with more than one series; legend forces or hides it. tone gives a series a style color when the value means it, color any CSS color or token, like a neutral target. grid false removes the gridlines.',
}
</script>

<script setup lang="ts">
import { Grid, GridItem, LineChart } from '@odium-ui/vue'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const errors = [{ name: 'Error rate', values: [0.8, 1.1, 0.9, 2.4, 1.6, 0.7, 0.5], tone: 'danger' as const }]
const signups = [
  { name: 'Sign-ups', values: [120, 132, 128, 141, 150, 98, 87], tone: 'success' as const },
  { name: 'Target', values: [125, 125, 125, 125, 125, 125, 125], color: 'var(--od-color-border-strong)' },
]
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <LineChart :labels="days" :series="errors" legend :format="(v) => `${v}%`" title="Error rate" height="12rem" />
    </GridItem>
    <GridItem>
      <LineChart
        :labels="days"
        :series="signups"
        :grid="false"
        curve="linear"
        title="Sign-ups vs target"
        height="12rem"
      />
    </GridItem>
  </Grid>
</template>
