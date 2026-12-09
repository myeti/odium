<script lang="ts">
export const meta = {
  title: 'Multiple and labels',
  description:
    'multiple lets several files be picked at once. placeholder and button-label change the texts, icon adds a leading icon.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, FileInput } from '@odium-ui/vue'
import { Paperclip } from '@lucide/vue'

const photos = ref<File[]>([])
</script>

<template>
  <Field label="Photos" :hint="`${photos.length} selected`">
    <FileInput
      v-model="photos"
      name="photos"
      accept="image/*"
      multiple
      :icon="Paperclip"
      placeholder="No photo yet"
      button-label="Add photos"
    />
  </Field>
</template>
