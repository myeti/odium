import { Grid, GridItem, PricingCard } from '@odium-ui/react'

export default function ExcludedFeatures() {
  return (
    <Grid cols={3}>
      <GridItem>
        <PricingCard
          name="Free"
          price="$0"
          period="/ month"
          features={[
            '3 dashboards',
            '7-day history',
            { label: 'Alerts', included: false },
            { label: 'SSO', included: false },
          ]}
          cta="Choose Free"
        />
      </GridItem>
      <GridItem>
        <PricingCard
          name="Team"
          price="$19"
          period="/ user / month"
          features={['20 dashboards', '90-day history', 'Alerts', { label: 'SSO', included: false }]}
          excludedLabel="Not in Team:"
          cta="Choose Team"
        />
      </GridItem>
    </Grid>
  )
}
