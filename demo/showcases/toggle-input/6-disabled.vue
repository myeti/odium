<script lang="ts">
export const meta = {
  title: 'Disabled',
  description: 'Every segment disabled; for a single one, see Stretch.',
}
</script>

<script setup lang="ts">
import { Field, ToggleInput } from '@odium-ui/vue'

const densities = [
  { label: 'Compact', value: 'compact' },
  { label: 'Comfortable', value: 'comfortable' },
]
</script>

<template>
  <Field label="Density" hint="Set by your admin">
    <ToggleInput model-value="compact" :options="densities" disabled />
  </Field>
</template>
