<script lang="ts">
export const meta = {
  title: 'Disabled and read-only',
  description:
    'Disabled: not editable, not focusable, not submitted. Read-only (the native attribute): focusable and submitted, for a value the user can copy but not change.',
}
</script>

<script setup lang="ts">
import { Field, Grid, GridItem, StringInput } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <Field label="Organization" hint="Disabled">
        <StringInput name="organization" model-value="Acme" disabled />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="Workspace ID" hint="Read-only">
        <StringInput name="workspace-id" model-value="ws_8f3a21" readonly />
      </Field>
    </GridItem>
  </Grid>
</template>
