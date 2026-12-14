<script lang="ts">
export const meta = {
  title: 'Block',
  description:
    'block covers its positioned parent: here a Panel, which positions itself for it. Mark the region aria-busy meanwhile; the overlay blocks the pointer, not the keyboard.',
  bare: true,
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, EmptyState, Grid, GridItem, Loader, Panel } from '@odium-ui/vue'

const loading = ref(true)
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <Panel title="Revenue" subtitle="Last 30 days" :aria-busy="loading || undefined">
        <EmptyState small title="Chart" />
        <Loader v-if="loading" block label="Loading revenue…" />
      </Panel>
    </GridItem>
    <GridItem>
      <Panel title="Small" aria-busy="true">
        <EmptyState small title="Any positioned box" />
        <Loader block size="small" />
      </Panel>
    </GridItem>
  </Grid>
  <!-- demo -->
  <div class="stack row">
    <Button small soft @click="loading = !loading">{{ loading ? 'Stop loading' : 'Reload the panel' }}</Button>
  </div>
  <!-- /demo -->
</template>
