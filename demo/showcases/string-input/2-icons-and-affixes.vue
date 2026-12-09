<script lang="ts">
export const meta = {
  title: 'Icons, prefix and suffix',
  description:
    'A leading icon (a component, or an image URL), and text or elements before and after the value with the left and right slots: a scheme, a domain, a unit.',
}
</script>

<script setup lang="ts">
import { Field, Grid, GridItem, StringInput } from '@odium-ui/vue'
import { AtSign, Search } from '@lucide/vue'
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <Field label="Search">
        <StringInput name="search" type="search" :icon="Search" placeholder="Search reports" />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="Handle">
        <StringInput name="handle" :icon="AtSign" placeholder="ada" />
      </Field>
    </GridItem>
    <GridItem :span-cols="2">
      <Field label="Workspace URL" hint="left and right slots">
        <StringInput name="workspace">
          <template #left>https://</template>
          <template #right>.acme.dev</template>
        </StringInput>
      </Field>
    </GridItem>
  </Grid>
</template>
