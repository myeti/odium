<script lang="ts">
export const meta = {
  title: 'Line heights',
  description:
    'base (1.5) for running text, by default; tight (1.25) for UI — controls, titles, table cells — and the .tight Text modifier.',
}
</script>

<script setup lang="ts">
import { Grid, GridItem } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <div class="stack small">
        <p class="text strong">line-height-base</p>
        <p class="text">
          Reports are generated every night and kept for a year. Older reports are archived, and can be restored from
          the settings of the workspace.
        </p>
      </div>
    </GridItem>
    <GridItem>
      <div class="stack small">
        <p class="text strong">line-height-tight</p>
        <p class="text tight">
          Reports are generated every night and kept for a year. Older reports are archived, and can be restored from
          the settings of the workspace.
        </p>
      </div>
    </GridItem>
  </Grid>
</template>
