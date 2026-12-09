<script lang="ts">
export const meta = {
  title: 'Suggestions',
  description: 'Common values offered under the input, any other one can still be typed.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, NumberInput, Suggestions } from '@odium-ui/vue'

const discount = ref<number | null>(null)
</script>

<template>
  <Field label="Discount" hint="0 to 100, step 5">
    <NumberInput v-model="discount" name="discount" :min="0" :max="100" :step="5">
      <template #right>%</template>
    </NumberInput>
    <Suggestions :items="['5', '10', '15', '20', '25', '50']" />
  </Field>
</template>
