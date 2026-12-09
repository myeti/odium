<script lang="ts">
export const meta = {
  title: 'Person and stats',
  description:
    "A person: initials (or a picture), the name as an h3, a role, a short text, a row of stats and actions. Narrow, it's centered.",
  bare: true,
}
</script>

<script setup lang="ts">
import { Mail, UserPlus } from '@lucide/vue'
import { Button, Grid, GridItem, ProfileCard } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="3">
    <GridItem>
      <ProfileCard
        name="Ada Lovelace"
        role="Lead analyst"
        :stats="[
          { label: 'Reports', value: 128 },
          { label: 'Followers', value: '2.4k' },
          { label: 'Teams', value: 4 },
        ]"
      >
        Writes the dashboards everyone else reads.
        <template #actions>
          <Button small soft :icon-left="Mail">Message</Button>
          <Button small main plain :icon-left="UserPlus">Follow</Button>
        </template>
      </ProfileCard>
    </GridItem>
    <GridItem>
      <ProfileCard
        name="Grace Hopper"
        role="Platform engineer"
        :stats="[
          { label: 'Deploys', value: 342 },
          { label: 'Reviews', value: 87 },
        ]"
      />
    </GridItem>
    <GridItem>
      <ProfileCard name="Margaret Hamilton" role="Flight software">
        <template #actions>
          <Button small soft :icon-left="Mail">Message</Button>
        </template>
      </ProfileCard>
    </GridItem>
  </Grid>
</template>
