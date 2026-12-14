import { Grid, GridItem, PricingCard } from '@odium-ui/react'

export default function Featured() {
  return (
    <Grid cols={3}>
      <GridItem>
        <PricingCard
          name="Starter"
          price="$9"
          period="/ month"
          features={['5 dashboards', '30-day history']}
          cta="Choose Starter"
        />
      </GridItem>
      <GridItem>
        <PricingCard
          name="Pro"
          price="$29"
          period="/ user / month"
          features={['Unlimited dashboards', '1-year history', 'Alerts']}
          cta="Choose Pro"
          featured
          badge="Most popular"
        />
      </GridItem>
    </Grid>
  )
}
