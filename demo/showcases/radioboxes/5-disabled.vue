<script lang="ts">
export const meta = {
  title: 'Disabled',
  description: 'The whole group, or a single option with disabled on it (see Hints and object values).',
}
</script>

<script setup lang="ts">
import { Field, Radioboxes } from '@odium-ui/vue'

const regions = [
  { label: 'Europe', value: 'eu' },
  { label: 'United States', value: 'us' },
]
</script>

<template>
  <Field label="Data region" hint="Set when the workspace was created">
    <Radioboxes model-value="eu" :options="regions" inline disabled />
  </Field>
</template>
