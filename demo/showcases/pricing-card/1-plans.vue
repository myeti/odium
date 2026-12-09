<script lang="ts">
export const meta = {
  title: 'Plans',
  description:
    'A plan per card: a name (an h3), a price and its period, a description, the features and a call to action, which emits select. The feature lists grow so the buttons of a row line up.',
  bare: true,
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Grid, GridItem, PricingCard } from '@odium-ui/vue'

const plan = ref('Pro')
</script>

<template>
  <Grid :cols="3">
    <GridItem>
      <PricingCard
        name="Free"
        price="$0"
        period="/ month"
        description="For individuals getting started."
        :features="['3 dashboards', '7-day history']"
        cta="Choose Free"
        @select="plan = 'Free'"
      />
    </GridItem>
    <GridItem>
      <PricingCard
        name="Pro"
        price="$29"
        period="/ user / month"
        description="For teams that live in their dashboards."
        :features="['Unlimited dashboards', '1-year history', 'Alerts']"
        cta="Choose Pro"
        @select="plan = 'Pro'"
      />
    </GridItem>
    <GridItem>
      <PricingCard
        name="Enterprise"
        price="Custom"
        description="Security and support at scale."
        :features="['Everything in Pro', 'Unlimited history', 'SSO and SCIM', 'Dedicated support']"
        cta="Contact sales"
        @select="plan = 'Enterprise'"
      />
    </GridItem>
  </Grid>
  <p class="text muted">Selected: {{ plan }}.</p>
</template>
