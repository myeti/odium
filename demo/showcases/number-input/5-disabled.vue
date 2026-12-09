<script lang="ts">
export const meta = {
  title: 'Disabled',
  description: 'The value and the steppers are disabled, and it is not submitted.',
}
</script>

<script setup lang="ts">
import { Field, NumberInput } from '@odium-ui/vue'
</script>

<template>
  <Field label="Quota" hint="Set by your plan">
    <NumberInput :model-value="100" disabled />
  </Field>
</template>
