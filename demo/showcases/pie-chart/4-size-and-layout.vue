<script lang="ts">
export const meta = {
  title: 'Size and layout',
  description:
    'size sets the diameter (12rem by default), shrinking to fit. From 26rem wide, the pie sits beside its legend; narrower, as in this column, the legend goes under it.',
}
</script>

<script setup lang="ts">
import { Grid, GridItem, PieChart } from '@odium-ui/vue'

const plans = [
  { label: 'Starter', value: 412 },
  { label: 'Team', value: 236 },
  { label: 'Enterprise', value: 58 },
]
</script>

<template>
  <Grid :cols="3">
    <GridItem :span-cols="2">
      <PieChart :items="plans" title="Customers by plan" size="8rem" />
    </GridItem>
    <GridItem>
      <PieChart :items="plans" title="Customers by plan" size="8rem" />
    </GridItem>
  </Grid>
</template>
