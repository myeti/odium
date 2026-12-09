<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    "A color, typed as hex (3 or 6 digits) or picked with the browser's color picker at its start. The value is #rrggbb, or empty.",
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { ColorInput, Field } from '@odium-ui/vue'

const brand = ref('#98a6ff')
</script>

<template>
  <Field label="Brand color" :hint="brand || 'empty'">
    <ColorInput v-model="brand" name="brand" />
  </Field>
</template>
