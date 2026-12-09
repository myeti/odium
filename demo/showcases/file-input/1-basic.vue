<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'Files picked with a button, their names shown in the box, with a button to clear them. accept filters the picker. The value is a list of File objects.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, FileInput } from '@odium-ui/vue'

const resume = ref<File[]>([])
</script>

<template>
  <Field label="Resume" hint="PDF only">
    <FileInput v-model="resume" name="resume" accept=".pdf,application/pdf" />
  </Field>
</template>
