import { UserPlus } from 'lucide-react'
import { Button, Grid, GridItem, NotificationItem, NotificationList } from '@odium-ui/react'

export default function Narrow() {
  return (
    <Grid cols={3}>
      <GridItem>
        <NotificationList title="Invitations">
          <NotificationItem
            title="Léa Martin invited you to “Growth”"
            message="Join the workspace to see its dashboards."
            time="1 h"
            icon={<UserPlus />}
            new
            actions={
              <>
                <Button small soft>
                  Decline
                </Button>
                <Button small main plain>
                  Join
                </Button>
              </>
            }
          />
        </NotificationList>
      </GridItem>
    </Grid>
  )
}
