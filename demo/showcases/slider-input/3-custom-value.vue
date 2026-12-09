<script lang="ts">
export const meta = {
  title: 'Custom value',
  description: 'Hide the built-in value with show-value false and show your own, with its unit, in the right slot.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, SliderInput } from '@odium-ui/vue'

const brightness = ref(40)
</script>

<template>
  <Field label="Brightness">
    <SliderInput v-model="brightness" name="brightness" :show-value="false">
      <template #right>{{ brightness }} %</template>
    </SliderInput>
  </Field>
</template>
