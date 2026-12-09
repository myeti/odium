<script lang="ts">
export const meta = {
  title: 'Disabled',
  description: 'Both thumbs are locked and the values not submitted.',
}
</script>

<script setup lang="ts">
import { Field, RangeInput } from '@odium-ui/vue'
</script>

<template>
  <Field label="Budget">
    <RangeInput :model-value="[30, 70]" disabled />
  </Field>
</template>
