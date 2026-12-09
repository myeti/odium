<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'A zone to drop files on, or to browse from. With multiple, dropped files add to the list, each with a remove button; accept also filters the dropped files.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, FileDropInput } from '@odium-ui/vue'

const attachments = ref<File[]>([])
</script>

<template>
  <Field label="Attachments" hint="Images and PDFs">
    <FileDropInput v-model="attachments" name="attachments" accept="image/*,.pdf" multiple />
  </Field>
</template>
