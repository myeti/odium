<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'One choice among a few options, all visible: for 2 to 5 options, a SelectInput beyond. The value is null until an option is picked.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, Radioboxes } from '@odium-ui/vue'

const contact = ref<string | null>(null)
</script>

<template>
  <Field label="Preferred contact" :hint="`Value: ${contact}`">
    <Radioboxes v-model="contact" name="contact" :options="['Email', 'Phone', 'Mail']" />
  </Field>
</template>
