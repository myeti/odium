<script lang="ts">
export const meta = {
  title: 'Collected headings',
  description:
    'Without items, it collects the h2 and h3 of the Page body, or the selector within the target, and again when the content changes. Hidden ones are skipped: open the disclosure to add its heading.',
}
</script>

<script setup lang="ts">
import { Disclosure, Grid, GridItem, Heading, QuickMenu } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="3">
    <GridItem :span-cols="2">
      <div id="quick-menu-sample" class="stack">
        <Heading :level="4" title="Getting started" />
        <p class="text muted">Install the package and import its styles.</p>
        <Heading :level="4" title="Your first page" />
        <p class="text muted">A MainMenu, a Page and a PageHeader.</p>
        <Disclosure title="Going further">
          <div class="stack">
            <Heading :level="4" title="Theming" />
            <p class="text muted">Colors and fonts are custom properties.</p>
          </div>
        </Disclosure>
      </div>
    </GridItem>
    <GridItem>
      <QuickMenu target="#quick-menu-sample" selector="h4" title="In this sample" />
    </GridItem>
  </Grid>
  <!-- demo -->
  <p class="text muted small">
    Headings without an id get one from their label. A <code>data-quick-menu-label</code> attribute gives a shorter
    label, <code>data-quick-menu-level</code> another level.
  </p>
  <!-- /demo -->
</template>
