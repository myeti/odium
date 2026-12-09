<script lang="ts">
export const meta = {
  title: 'Display',
  description:
    'A technical look: a small label, a large monospaced value and a short accent bar. For a row of counters on an operations screen.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Grid, GridItem, MetricCard } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="4">
    <GridItem><MetricCard display label="Workflows" value="96" :progress="28" invert /></GridItem>
    <GridItem><MetricCard display label="Ops" value="352" :progress="64" invert /></GridItem>
    <GridItem><MetricCard display label="Queued" value="18" :progress="12" main /></GridItem>
    <GridItem><MetricCard display label="Errors" value="3" :progress="6" danger /></GridItem>
  </Grid>
</template>
