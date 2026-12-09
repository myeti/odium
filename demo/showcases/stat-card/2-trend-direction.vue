<script lang="ts">
export const meta = {
  title: 'Good and bad trends',
  description:
    'Up is good by default; invert-trend makes down good (costs, latency, churn). A text delta is shown as is, its leading sign giving the direction (up without one); direction sets it explicitly.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Activity, Clock, UserPlus } from '@lucide/vue'
import { Grid, GridItem, StatCard } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="3">
    <GridItem>
      <StatCard label="Response time" value="182 ms" :delta="-8" invert-trend caption="down is good" :icon="Clock" />
    </GridItem>
    <GridItem>
      <StatCard label="Error rate" value="0.42%" delta="+0.1 pt" invert-trend caption="vs yesterday" :icon="Activity" />
    </GridItem>
    <GridItem>
      <StatCard
        label="Sign-ups"
        value="1,204"
        delta="No change"
        direction="flat"
        caption="vs last week"
        :icon="UserPlus"
      />
    </GridItem>
  </Grid>
</template>
