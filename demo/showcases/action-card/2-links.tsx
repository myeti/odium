import { UserRound, Users } from 'lucide-react'
import { ActionCard, Grid, GridItem } from '@odium-ui/react'

export default function Links() {
  return (
    <Grid cols={2}>
      <GridItem>
        <ActionCard title="Customers" description="Every account and its plan." icon={<Users />} to="/customers" />
      </GridItem>
      <GridItem>
        <ActionCard
          title="Your profile"
          description="Name, picture and notifications."
          icon={<UserRound />}
          to="/profile"
        />
      </GridItem>
    </Grid>
  )
}
