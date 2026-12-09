<script lang="ts">
export const meta = {
  title: 'Radius',
  description:
    'Small corners, larger as the element grows: s for tags and inner buttons, m for controls, buttons and menus, l for panels and dialogs, full for pills and avatars.',
}
</script>

<script setup lang="ts">
import { Grid, GridItem, Panel } from '@odium-ui/vue'
import { useTokens } from '../../tokens'

const radii = [
  { name: 's', use: 'Tags, inner buttons, inline code' },
  { name: 'm', use: 'Controls, buttons, menus' },
  { name: 'l', use: 'Panels, dialogs, popovers' },
  { name: 'full', use: 'Pills, avatars, round buttons' },
]
const values = useTokens(radii.map((radius) => `radius-${radius.name}`))
</script>

<template>
  <!-- Samples: panels with each radius. -->
  <Grid :cols="4">
    <GridItem v-for="radius in radii" :key="radius.name">
      <Panel
        :title="`radius-${radius.name}`"
        :subtitle="values[`radius-${radius.name}`]"
        :style="{ borderRadius: `var(--od-radius-${radius.name})` }"
      >
        <p class="text muted small">{{ radius.use }}</p>
      </Panel>
    </GridItem>
  </Grid>
</template>
