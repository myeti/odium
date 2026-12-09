<script lang="ts">
export const meta = {
  title: 'Sparkline',
  description:
    'trend draws a small decorative line of the recent values, in the card tone. When the card is at least 20rem wide (a container query), the sparkline moves beside the value.',
  bare: true,
}
</script>

<script setup lang="ts">
import { DollarSign, Users } from '@lucide/vue'
import { Grid, GridItem, StatCard } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="12">
    <GridItem :span-cols="3">
      <StatCard
        label="Revenue"
        value="$48,210"
        :delta="12.4"
        :icon="DollarSign"
        main
        :trend="[12, 18, 15, 22, 28, 25, 34, 38]"
      />
    </GridItem>
    <GridItem :span-cols="3">
      <StatCard label="Active users" value="2,841" :delta="-3.1" :icon="Users" :trend="[40, 38, 41, 36, 35, 37, 33]" />
    </GridItem>
    <GridItem :span-cols="6">
      <StatCard
        label="Conversion"
        value="3.8%"
        :delta="0"
        caption="wide: the sparkline beside"
        warn
        :trend="[3.6, 3.9, 3.7, 3.8, 3.8, 3.9, 3.8, 3.8]"
      />
    </GridItem>
  </Grid>
</template>
