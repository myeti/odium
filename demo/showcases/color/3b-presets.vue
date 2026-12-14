<script lang="ts">
export const meta = {
  title: 'Presets',
  description:
    'Seven built-in accent palettes, orthogonal to dark and light themes. Set $preset at compile time or data-preset on <html> — or on any subtree, as on each card below.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Badge, Button, Grid, GridItem, Panel, ProgressBar } from '@odium-ui/vue'
import { presets, settings } from '../../settings'
</script>

<template>
  <Grid :cols="3">
    <GridItem v-for="preset in presets" :key="preset.id">
      <Panel
        :data-preset="preset.id"
        :title="preset.label"
        :subtitle="preset.description"
        :main="settings.preset === preset.id"
      >
        <template #header>
          <Badge v-if="settings.preset === preset.id" main dot label="Active" />
        </template>
        <div class="stack">
          <ProgressBar :value="68" aria-label="Sample progress" small />
          <div class="stack row between">
            <Badge main label="Primary" />
            <!-- demo -->
            <Button
              main
              :plain="settings.preset !== preset.id"
              :soft="settings.preset === preset.id"
              small
              @click="settings.preset = preset.id"
            >
              {{ settings.preset === preset.id ? 'Selected' : 'Use preset' }}
            </Button>
            <!-- /demo -->
          </div>
        </div>
      </Panel>
    </GridItem>
  </Grid>
</template>
