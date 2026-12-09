<script lang="ts">
export const meta = {
  title: 'Disabled',
  description: 'Shown, not editable, not submitted.',
}
</script>

<script setup lang="ts">
import { Field, TextInput } from '@odium-ui/vue'
</script>

<template>
  <Field label="Archived comment">
    <TextInput model-value="This ticket was closed on 2026-11-30." disabled :rows="2" />
  </Field>
</template>
