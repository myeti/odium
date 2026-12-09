<script lang="ts">
export const meta = {
  title: 'Link and footer',
  description:
    'With a route, the call to action is a link. The footer slot replaces it altogether: the current plan, several actions.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Badge, Button, Grid, GridItem, PricingCard } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="3">
    <GridItem>
      <PricingCard
        name="Enterprise"
        price="Custom"
        :features="['Everything in Pro', 'SSO and SCIM']"
        cta="Talk to us"
        to="/customers"
      />
    </GridItem>
    <GridItem>
      <PricingCard name="Pro" price="$29" period="/ user / month" :features="['Unlimited dashboards', 'Alerts']">
        <template #footer>
          <div class="stack row">
            <Badge success label="Current plan" />
            <Button small soft>Manage</Button>
          </div>
        </template>
      </PricingCard>
    </GridItem>
  </Grid>
</template>
