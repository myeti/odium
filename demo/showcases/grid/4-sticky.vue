<script lang="ts">
export const meta = {
  title: 'Sticky item',
  description:
    'A sticky GridItem stays in view, under the page header, while the rest of the grid scrolls by: a summary beside a long list. In a single column, it scrolls with the rest.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Button, DescriptionItem, DescriptionList, Grid, GridItem, Panel } from '@odium-ui/vue'

const steps = ['Account', 'Workspace', 'Data sources', 'Dashboards', 'Alerts', 'Team']
</script>

<template>
  <Grid :cols="12">
    <GridItem :span-cols="8">
      <div class="stack">
        <Panel v-for="(step, i) in steps" :key="step" :title="`${i + 1}. ${step}`">
          <p class="text muted">Settings of this step. Scroll: the summary stays beside them.</p>
        </Panel>
      </div>
    </GridItem>
    <GridItem :span-cols="4" sticky>
      <Panel title="Summary">
        <DescriptionList>
          <DescriptionItem label="Steps" :value="steps.length" />
          <DescriptionItem label="Done" value="2" />
        </DescriptionList>
        <template #footer>
          <Button small main plain>Continue</Button>
        </template>
      </Panel>
    </GridItem>
  </Grid>
</template>
