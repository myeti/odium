<script lang="ts">
export const meta = {
  title: 'Framed',
  description:
    'Corner brackets, like the frame of a display, in the tone or muted. Keep it for the one panel that matters on a screen: a headline figure, an alert.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Badge, Grid, GridItem, Panel, ProgressBar } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="3">
    <GridItem>
      <Panel framed warn title="Threat level" subtitle="Composite risk, now">
        <template #header><Badge warn outline label="High" /></template>
        <div class="stack small">
          <ProgressBar warn :value="69" label="Risk score" value-text="69 / 100" />
          <p class="text muted small">+7 in the last hour</p>
        </div>
      </Panel>
    </GridItem>
    <GridItem>
      <Panel framed success title="Blocked" subtitle="Last 24 hours">
        <p class="text strong">18,407 attacks</p>
        <p class="text muted small">99.8% of inbound traffic</p>
      </Panel>
    </GridItem>
    <GridItem>
      <Panel framed title="Uptime" subtitle="Untoned: muted brackets">
        <p class="text strong">99.98%</p>
        <p class="text muted small">Last 30 days</p>
      </Panel>
    </GridItem>
  </Grid>
</template>
