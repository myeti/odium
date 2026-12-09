<script lang="ts">
export const meta = {
  title: 'Disabled',
  description: "A disabled card can't be clicked; a disabled link renders as a disabled button.",
  bare: true,
}
</script>

<script setup lang="ts">
import { Shield, Users } from '@lucide/vue'
import { ActionCard, Grid, GridItem } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <ActionCard title="Security review" description="Available on the Enterprise plan." :icon="Shield" disabled />
    </GridItem>
    <GridItem>
      <ActionCard title="Customers" description="A disabled link." :icon="Users" to="/customers" disabled />
    </GridItem>
  </Grid>
</template>
