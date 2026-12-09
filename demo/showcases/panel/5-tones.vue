<script lang="ts">
export const meta = {
  title: 'Tones',
  description:
    'The styles and appearances of Button: a style lights the panel from below with a neon border and halo, soft does without the border, plain fills with the tone. For a panel that must stand out: a warning, a success, a call to action.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Grid, GridItem, Panel } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="3">
    <GridItem>
      <Panel main title="Main" subtitle="Default appearance">
        <p class="text muted">Lit from below, neon border and halo.</p>
      </Panel>
    </GridItem>
    <GridItem>
      <Panel main soft title="Main" subtitle="Soft">
        <p class="text muted">Lit from below, no border.</p>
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
