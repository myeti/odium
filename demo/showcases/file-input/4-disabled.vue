<script lang="ts">
export const meta = {
  title: 'Disabled',
  description: 'The button is disabled and nothing is submitted.',
}
</script>

<script setup lang="ts">
import { Field, FileInput } from '@odium-ui/vue'
</script>

<template>
  <Field label="Archive" hint="Uploads are paused">
    <FileInput name="archive" disabled />
  </Field>
</template>
