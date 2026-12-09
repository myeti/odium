<script lang="ts">
export const meta = {
  title: 'Elevation',
  description:
    'Depth comes from three soft shadows rather than heavy borders, darker in the dark theme. s-center is s without offset, evenly around a selected item.',
}
</script>

<script setup lang="ts">
import { Grid, GridItem, Panel } from '@odium-ui/vue'

const shadows = [
  { name: 's', use: 'Cards at rest' },
  { name: 's-center', use: 'Selected items' },
  { name: 'm', use: 'Panels, the main menu' },
  { name: 'l', use: 'Popovers, dropdowns, dialogs, toasts' },
]
</script>

<template>
  <!-- Samples: panels with each shadow, through --od-panel-shadow. -->
  <Grid :cols="4">
    <GridItem v-for="shadow in shadows" :key="shadow.name">
      <Panel :title="`shadow-${shadow.name}`" :style="{ '--od-panel-shadow': `var(--od-shadow-${shadow.name})` }">
        <p class="text muted small">{{ shadow.use }}</p>
      </Panel>
    </GridItem>
  </Grid>
</template>
