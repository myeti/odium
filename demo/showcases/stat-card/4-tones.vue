<script lang="ts">
export const meta = {
  title: 'Tones',
  description:
    "main, success, warn, danger or invert color the icon and the sparkline; grey by default. The tone doesn't change the delta's color, which follows the trend.",
  bare: true,
}
</script>

<script setup lang="ts">
import { Activity, Clock, Cpu, DollarSign, HardDrive, Users } from '@lucide/vue'
import { Grid, GridItem, StatCard } from '@odium-ui/vue'

const trend = [4, 6, 5, 8, 7, 9, 11]
</script>

<template>
  <Grid :cols="3">
    <GridItem><StatCard label="Default" value="1,024" :icon="Users" :trend="trend" /></GridItem>
    <GridItem><StatCard label="Main" value="$48,210" :icon="DollarSign" main :trend="trend" /></GridItem>
    <GridItem><StatCard label="Success" value="99.98%" :icon="Activity" success :trend="trend" /></GridItem>
    <GridItem><StatCard label="Warn" value="82%" :icon="HardDrive" warn :trend="trend" /></GridItem>
    <GridItem><StatCard label="Danger" value="12 errors" :icon="Cpu" danger :trend="trend" /></GridItem>
    <GridItem><StatCard label="Invert" value="182 ms" :icon="Clock" invert :trend="trend" /></GridItem>
  </Grid>
</template>
