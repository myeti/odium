<script lang="ts">
export const meta = {
  title: 'Small',
  description:
    'small makes the box 2rem high, like a small Button, with smaller text and icons: for toolbars, table rows and dense panels. Every control takes it; inside a small Toolbar, controls are small without it.',
}
</script>

<script setup lang="ts">
import { Button, Field, Grid, GridItem, StringInput, Toolbar } from '@odium-ui/vue'
import { Plus, Search } from '@lucide/vue'
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <Field label="Default">
        <StringInput name="default" placeholder="2.5rem high" />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="Small">
        <StringInput small name="small" placeholder="2rem high" />
      </Field>
    </GridItem>
  </Grid>
  <Toolbar label="Filters" small>
    <StringInput type="search" :icon="Search" aria-label="Search" placeholder="Search…" />
    <template #end><Button main plain :icon-left="Plus">New</Button></template>
  </Toolbar>
</template>
