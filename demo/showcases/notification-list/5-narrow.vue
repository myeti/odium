<script lang="ts">
export const meta = {
  title: 'Narrow',
  description: 'Narrower than 28rem, as in a popover or a side column, the items’ actions move under their text.',
}
</script>

<script setup lang="ts">
import { UserPlus } from '@lucide/vue'
import { Button, Grid, GridItem, NotificationItem, NotificationList } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="3">
    <GridItem>
      <NotificationList title="Invitations">
        <NotificationItem
          title="Léa Martin invited you to “Growth”"
          message="Join the workspace to see its dashboards."
          time="1 h"
          :icon="UserPlus"
          new
        >
          <template #actions>
            <Button small soft>Decline</Button>
            <Button small main plain>Join</Button>
          </template>
        </NotificationItem>
      </NotificationList>
    </GridItem>
  </Grid>
</template>
