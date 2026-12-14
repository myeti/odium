import { useState } from 'react'
import { Grid, GridItem, PricingCard } from '@odium-ui/react'

export default function Plans() {
  const [plan, setPlan] = useState('Pro')

  return (
    <>
      <Grid cols={3}>
        <GridItem>
          <PricingCard
            name="Free"
            price="$0"
            period="/ month"
            description="For individuals getting started."
            features={['3 dashboards', '7-day history']}
            cta="Choose Free"
            onSelect={() => setPlan('Free')}
          />
        </GridItem>
        <GridItem>
          <PricingCard
            name="Pro"
            price="$29"
            period="/ user / month"
            description="For teams that live in their dashboards."
            features={['Unlimited dashboards', '1-year history', 'Alerts']}
            cta="Choose Pro"
            onSelect={() => setPlan('Pro')}
          />
        </GridItem>
        <GridItem>
          <PricingCard
            name="Enterprise"
            price="Custom"
            description="Security and support at scale."
            features={['Everything in Pro', 'Unlimited history', 'SSO and SCIM', 'Dedicated support']}
            cta="Contact sales"
            onSelect={() => setPlan('Enterprise')}
          />
        </GridItem>
      </Grid>
      <p className="text muted">Selected: {plan}.</p>
    </>
  )
}
