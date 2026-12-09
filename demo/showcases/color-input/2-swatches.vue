<script lang="ts">
export const meta = {
  title: 'Swatches',
  description:
    'Preset colors under the input, picked with a click or the arrow keys. A swatch is a color, or an object with a label for screen readers.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { ColorInput, Field } from '@odium-ui/vue'

const accent = ref('#3ccf8e')

const palette = [
  { value: '#98a6ff', label: 'Periwinkle' },
  { value: '#3ccf8e', label: 'Green' },
  { value: '#f5b544', label: 'Amber' },
  { value: '#ff8585', label: 'Coral' },
  { value: '#5ccfe6', label: 'Cyan' },
  { value: '#c99bf0', label: 'Lilac' },
]
</script>

<template>
  <Field label="Accent" :hint="accent">
    <ColorInput v-model="accent" name="accent" :swatches="palette" />
  </Field>
</template>
