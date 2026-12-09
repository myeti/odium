<script lang="ts">
export const meta = {
  title: 'Wide',
  description:
    'From 26rem wide (a container query, not the viewport), the avatar sits beside the name: the same card fits a sidebar and a wide column.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Mail } from '@lucide/vue'
import { Button, Grid, GridItem, ProfileCard } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="12">
    <GridItem :span-cols="8">
      <ProfileCard
        name="Grace Hopper"
        role="Platform engineering · Arlington"
        :stats="[
          { label: 'Deploys', value: 342 },
          { label: 'Incidents', value: 2 },
          { label: 'Reviews', value: 87 },
        ]"
      >
        Keeps the release train on time.
        <template #actions>
          <Button small soft :icon-left="Mail">Message</Button>
        </template>
      </ProfileCard>
    </GridItem>
  </Grid>
</template>
