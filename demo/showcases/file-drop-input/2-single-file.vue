<script lang="ts">
export const meta = {
  title: 'Single file and labels',
  description:
    'Without multiple, a new file replaces the current one. drop-label and browse-label change the texts of the zone.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, FileDropInput } from '@odium-ui/vue'

const avatar = ref<File[]>([])
</script>

<template>
  <Field label="Avatar" hint="One PNG or JPEG">
    <FileDropInput
      v-model="avatar"
      name="avatar"
      accept="image/png,image/jpeg"
      drop-label="Drop your picture here or"
      browse-label="choose one"
    />
  </Field>
</template>
