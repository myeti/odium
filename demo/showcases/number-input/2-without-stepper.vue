<script lang="ts">
export const meta = {
  title: 'Without stepper',
  description:
    'For amounts and measures nobody steps through: no − / + buttons, a unit on the side. A fine step (0.01) allows decimals.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, NumberInput } from '@odium-ui/vue'

const price = ref<number | null>(null)
</script>

<template>
  <Field label="Price">
    <NumberInput v-model="price" name="price" :step="0.01" :min="0" :stepper="false" placeholder="0.00">
      <template #right>€</template>
    </NumberInput>
  </Field>
</template>
