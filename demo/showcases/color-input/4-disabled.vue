<script lang="ts">
export const meta = {
  title: 'Disabled',
  description: 'The input, the picker and the swatches are disabled.',
}
</script>

<script setup lang="ts">
import { ColorInput, Field } from '@odium-ui/vue'
</script>

<template>
  <Field label="Theme color" hint="Set by your organization">
    <ColorInput model-value="#f5b544" :swatches="['#f5b544', '#ff8585']" disabled />
  </Field>
</template>
