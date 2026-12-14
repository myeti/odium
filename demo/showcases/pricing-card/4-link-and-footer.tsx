import { Badge, Button, Grid, GridItem, PricingCard } from '@odium-ui/react'

export default function LinkAndFooter() {
  return (
    <Grid cols={3}>
      <GridItem>
        <PricingCard
          name="Enterprise"
          price="Custom"
          features={['Everything in Pro', 'SSO and SCIM']}
          cta="Talk to us"
          to="/customers"
        />
      </GridItem>
      <GridItem>
        <PricingCard
          name="Pro"
          price="$29"
          period="/ user / month"
          features={['Unlimited dashboards', 'Alerts']}
          footer={
            <div className="stack row">
              <Badge success label="Current plan" />
              <Button small soft>
                Manage
              </Button>
            </div>
          }
        />
      </GridItem>
    </Grid>
  )
}
