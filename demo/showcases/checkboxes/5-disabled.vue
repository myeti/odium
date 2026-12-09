<script lang="ts">
export const meta = {
  title: 'Disabled',
  description: 'The whole group, or a single option with disabled on it (see Basic).',
}
</script>

<script setup lang="ts">
import { Checkboxes, Field } from '@odium-ui/vue'
</script>

<template>
  <Field label="Permissions" hint="Set by your role">
    <Checkboxes :model-value="['Read']" :options="['Read', 'Write', 'Delete']" inline disabled />
  </Field>
</template>
