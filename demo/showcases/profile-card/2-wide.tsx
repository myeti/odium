import { Mail } from 'lucide-react'
import { Button, Grid, GridItem, ProfileCard } from '@odium-ui/react'

export default function Wide() {
  return (
    <Grid cols={12}>
      <GridItem spanCols={8}>
        <ProfileCard
          name="Grace Hopper"
          role="Platform engineering · Arlington"
          stats={[
            { label: 'Deploys', value: 342 },
            { label: 'Incidents', value: 2 },
            { label: 'Reviews', value: 87 },
          ]}
          actions={
            <Button small soft iconLeft={<Mail />}>
              Message
            </Button>
          }
        >
          Keeps the release train on time.
        </ProfileCard>
      </GridItem>
    </Grid>
  )
}
