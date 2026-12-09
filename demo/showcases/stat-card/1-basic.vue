<script lang="ts">
export const meta = {
  title: 'Value and delta',
  description:
    'A label and its icon, the value (formatted by you), and a delta with its arrow and sign: a number is a percentage, 0 is flat. A caption says what the delta compares to.',
  bare: true,
}
</script>

<script setup lang="ts">
import { DollarSign, Percent, Users } from '@lucide/vue'
import { Grid, GridItem, StatCard } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="3">
    <GridItem>
      <StatCard label="Revenue" value="$48,210" :delta="12.4" caption="vs last month" :icon="DollarSign" />
    </GridItem>
    <GridItem>
      <StatCard label="Active users" value="2,841" :delta="-3.1" caption="vs last week" :icon="Users" />
    </GridItem>
    <GridItem>
      <StatCard label="Conversion" value="3.8%" :delta="0" caption="vs last week" :icon="Percent" />
    </GridItem>
  </Grid>
</template>
