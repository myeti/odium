<script lang="ts">
export const meta = {
  title: 'Featured plan',
  description:
    'featured highlights the recommended plan: a primary border and ring, a larger shadow and a main plain button. A badge says why in words, so the highlight is not conveyed by color alone.',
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
        name="Starter"
        price="$9"
        period="/ month"
        :features="['5 dashboards', '30-day history']"
        cta="Choose Starter"
      />
    </GridItem>
    <GridItem>
      <PricingCard
        name="Pro"
        price="$29"
        period="/ user / month"
        :features="['Unlimited dashboards', '1-year history', 'Alerts']"
        cta="Choose Pro"
        featured
        badge="Most popular"
      />
    </GridItem>
  </Grid>
</template>
