<script lang="ts">
export const meta = {
  title: 'Tones',
  description:
    'The styles and appearances of Button: a style colors the border and tints the background, soft tints without a border, plain fills with the tone. For a panel that must stand out: a warning, a success, a call to action.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Grid, GridItem, Panel } from 'odium/vue'
</script>

<template>
  <Grid :cols="3">
    <GridItem>
      <Panel main title="Main" subtitle="Default appearance">
        <p class="text muted">Colored border, tinted background.</p>
      </Panel>
    </GridItem>
    <GridItem>
      <Panel main soft title="Main" subtitle="Soft">
        <p class="text muted">Tinted, no border.</p>
      </Panel>
    </GridItem>
    <GridItem>
      <Panel main plain title="Main" subtitle="Plain">
        <p>Solid background, contrasting text.</p>
      </Panel>
    </GridItem>
    <GridItem>
      <Panel success soft title="Success" subtitle="Soft">
        <p class="text muted">Backups are up to date.</p>
      </Panel>
    </GridItem>
    <GridItem>
      <Panel warn title="Warn" subtitle="Default appearance">
        <p class="text muted">Your trial ends in 3 days.</p>
      </Panel>
    </GridItem>
    <GridItem>
      <Panel danger plain title="Danger" subtitle="Plain">
        <p>Payment failed: update your card.</p>
      </Panel>
    </GridItem>
  </Grid>
</template>
