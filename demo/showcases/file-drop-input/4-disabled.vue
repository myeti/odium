<script lang="ts">
export const meta = {
  title: 'Disabled',
  description: 'The zone accepts no drop and no browsing.',
}
</script>

<script setup lang="ts">
import { Field, FileDropInput } from '@odium-ui/vue'
</script>

<template>
  <Field label="Attachments" hint="Uploads are paused">
    <FileDropInput name="attachments" disabled />
  </Field>
</template>
