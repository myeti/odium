<script lang="ts">
export const meta = {
  title: 'Disabled',
  description: 'Neither searchable nor changeable, and not submitted.',
}
</script>

<script setup lang="ts">
import { Combobox, Field } from '@odium-ui/vue'
</script>

<template>
  <Field label="Owner" hint="Transfer the project to change it">
    <Combobox model-value="Ada Lovelace" :options="['Ada Lovelace', 'Grace Hopper']" disabled />
  </Field>
</template>
