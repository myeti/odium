<script lang="ts">
export const meta = {
  title: 'Tones',
  description: "The bar takes the card's tone: main by default, or success, warn, danger, invert.",
  bare: true,
}
</script>

<script setup lang="ts">
import { Grid, GridItem, MetricCard } from '@odium-ui/vue'

const tones = [
  { label: 'Main', props: { main: true }, progress: 40 },
  { label: 'Success', props: { success: true }, progress: 100 },
  { label: 'Warn', props: { warn: true }, progress: 82 },
  { label: 'Danger', props: { danger: true }, progress: 97 },
  { label: 'Invert', props: { invert: true }, progress: 60 },
]
</script>

<template>
  <Grid :cols="5">
    <GridItem v-for="tone in tones" :key="tone.label">
      <MetricCard v-bind="tone.props" :label="tone.label" :value="`${tone.progress}%`" :progress="tone.progress" />
    </GridItem>
  </Grid>
</template>
