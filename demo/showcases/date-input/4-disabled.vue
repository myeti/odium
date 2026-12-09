<script lang="ts">
export const meta = {
  title: 'Disabled',
  description: 'Shown, not editable, not submitted.',
}
</script>

<script setup lang="ts">
import { Field, DateInput } from '@odium-ui/vue'
</script>

<template>
  <Field label="Created on">
    <DateInput model-value="2026-11-30" disabled />
  </Field>
</template>
