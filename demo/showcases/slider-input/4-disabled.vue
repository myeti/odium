<script lang="ts">
export const meta = {
  title: 'Disabled',
  description: 'The thumb is locked and the value not submitted.',
}
</script>

<script setup lang="ts">
import { Field, SliderInput } from '@odium-ui/vue'
</script>

<template>
  <Field label="Quality" hint="Set by your plan">
    <SliderInput :model-value="75" disabled />
  </Field>
</template>
