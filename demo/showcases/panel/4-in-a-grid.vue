<script lang="ts">
export const meta = {
  title: 'In a grid',
  description:
    'A panel fills its grid cell, so the panels of a row share their height and their footers line up. Without a title, subtitle or header slot, a panel is a body only.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Button, Grid, GridItem, Panel } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="12">
    <GridItem :span-cols="4">
      <Panel title="Active users" subtitle="Last 7 days">
        <p class="text muted">2,841 people opened a dashboard.</p>
      </Panel>
    </GridItem>
    <GridItem :span-cols="4">
      <Panel title="Danger zone">
        <p class="text muted">Deleting the workspace removes all its dashboards, for everyone.</p>
        <template #footer>
          <Button small danger plain>Delete workspace</Button>
        </template>
      </Panel>
    </GridItem>
    <GridItem :span-cols="4">
      <Panel>
        <p class="text muted">Body only: no header, no footer.</p>
      </Panel>
    </GridItem>
  </Grid>
</template>
