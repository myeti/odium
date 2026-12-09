<script lang="ts">
export const meta = {
  title: 'Progress',
  description:
    'progress (0 to 100) adds a thin bar, a progressbar named by the label: a share of a capacity. A tone colors the bar: warn or danger when it fills up.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Cpu, HardDrive, Layers } from '@lucide/vue'
import { Grid, GridItem, MetricCard } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="3">
    <GridItem>
      <MetricCard label="CPU" :icon="Cpu" value="5.4%" :progress="5.4" caption="4 cores · load 0.75" />
    </GridItem>
    <GridItem>
      <MetricCard label="Memory" :icon="Layers" value="2.2 GB" total="7.6 GB" :progress="29" caption="29% used" />
    </GridItem>
    <GridItem>
      <MetricCard label="Disk" :icon="HardDrive" value="412 GB" total="500 GB" :progress="82" warn caption="82% used" />
    </GridItem>
  </Grid>
</template>
