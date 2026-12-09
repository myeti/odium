<script lang="ts">
export const meta = {
  title: 'Excluded features',
  description:
    'A feature with included: false is muted, with a minus sign, and announced with a hidden prefix, "Not included:" or the excluded-label: to compare plans line by line.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Grid, GridItem, PricingCard } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="3">
    <GridItem>
      <PricingCard
        name="Free"
        price="$0"
        period="/ month"
        :features="[
          '3 dashboards',
          '7-day history',
          { label: 'Alerts', included: false },
          { label: 'SSO', included: false },
        ]"
        cta="Choose Free"
      />
    </GridItem>
    <GridItem>
      <PricingCard
        name="Team"
        price="$19"
        period="/ user / month"
        :features="['20 dashboards', '90-day history', 'Alerts', { label: 'SSO', included: false }]"
        excluded-label="Not in Team:"
        cta="Choose Team"
      />
    </GridItem>
  </Grid>
</template>
