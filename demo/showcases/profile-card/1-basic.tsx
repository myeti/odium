import { Mail, UserPlus } from 'lucide-react'
import { Button, Grid, GridItem, ProfileCard } from '@odium-ui/react'

export default function Basic() {
  return (
    <Grid cols={3}>
      <GridItem>
        <ProfileCard
          name="Ada Lovelace"
          role="Lead analyst"
          stats={[
            { label: 'Reports', value: 128 },
            { label: 'Followers', value: '2.4k' },
            { label: 'Teams', value: 4 },
          ]}
          actions={
            <>
              <Button small soft iconLeft={<Mail />}>
                Message
              </Button>
              <Button small main plain iconLeft={<UserPlus />}>
                Follow
              </Button>
            </>
          }
        >
          Writes the dashboards everyone else reads.
        </ProfileCard>
      </GridItem>
      <GridItem>
        <ProfileCard
          name="Grace Hopper"
          role="Platform engineer"
          stats={[
            { label: 'Deploys', value: 342 },
            { label: 'Reviews', value: 87 },
          ]}
        />
      </GridItem>
      <GridItem>
        <ProfileCard
          name="Margaret Hamilton"
          role="Flight software"
          actions={
            <Button small soft iconLeft={<Mail />}>
              Message
            </Button>
          }
        />
      </GridItem>
    </Grid>
  )
}
