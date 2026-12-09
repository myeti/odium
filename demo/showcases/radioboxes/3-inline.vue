<script lang="ts">
export const meta = {
  title: 'Inline',
  description: 'Options on one row, wrapping: for short labels. Arrow keys move the choice.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, Radioboxes } from '@odium-ui/vue'

const size = ref<string | null>('M')
</script>

<template>
  <Field label="T-shirt size">
    <Radioboxes v-model="size" name="size" :options="['XS', 'S', 'M', 'L', 'XL']" inline />
  </Field>
</template>
