<script lang="ts">
export const meta = {
  title: 'Value and total',
  description:
    'A compact system figure: an icon and a label, the value (already formatted), an optional muted total and a caption. For a KPI with a trend, use a StatCard.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Heart, Server, Timer } from '@lucide/vue'
import { Grid, GridItem, MetricCard } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="3">
    <GridItem><MetricCard label="Health" :icon="Heart" value="11" total="11" caption="All checks pass" /></GridItem>
    <GridItem><MetricCard label="Instances" :icon="Server" value="6" total="8" caption="2 stopped" /></GridItem>
    <GridItem><MetricCard label="Uptime" :icon="Timer" value="42 days" /></GridItem>
  </Grid>
</template>
