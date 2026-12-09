<script lang="ts">
export const meta = {
  title: 'Custom value',
  description: 'Hide the built-in values with show-value false and format them yourself in the right slot.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, RangeInput } from '@odium-ui/vue'

const hours = ref<[number, number]>([9, 18])
</script>

<template>
  <Field label="Opening hours">
    <RangeInput v-model="hours" :max="24" :show-value="false" from-label="Opens at" to-label="Closes at">
      <template #right>{{ hours[0] }}:00 – {{ hours[1] }}:00</template>
    </RangeInput>
  </Field>
</template>
