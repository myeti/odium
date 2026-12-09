<script lang="ts">
export const meta = {
  title: 'Extra content',
  description:
    'The default slot adds content at the bottom of the card: a goal, a breakdown. The sparkline is decorative: give the trend in text when it matters.',
  bare: true,
}
</script>

<script setup lang="ts">
import { DollarSign } from '@lucide/vue'
import { Grid, GridItem, ProgressBar, StatCard } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <StatCard label="Revenue" value="$48,210" :delta="12.4" caption="vs last month" :icon="DollarSign" main>
        <ProgressBar :value="48210" :max="60000" label="Quarter goal" value-text="80% of $60,000" show-value />
      </StatCard>
    </GridItem>
  </Grid>
</template>
