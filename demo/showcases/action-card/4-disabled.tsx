import { Shield, Users } from 'lucide-react'
import { ActionCard, Grid, GridItem } from '@odium-ui/react'

export default function Disabled() {
  return (
    <Grid cols={2}>
      <GridItem>
        <ActionCard
          title="Security review"
          description="Available on the Enterprise plan."
          icon={<Shield />}
          disabled
        />
      </GridItem>
      <GridItem>
        <ActionCard title="Customers" description="A disabled link." icon={<Users />} to="/customers" disabled />
      </GridItem>
    </Grid>
  )
}
