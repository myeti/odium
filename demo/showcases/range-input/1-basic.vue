<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'Two thumbs on one track for a minimum and a maximum: a price or a date filter. A thumb stops at the other one. Name each thumb with from-label and to-label.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, RangeInput } from '@odium-ui/vue'

const price = ref<[number, number]>([200, 800])
</script>

<template>
  <Field label="Price" hint="€0 to €1,000, step 50">
    <RangeInput
      v-model="price"
      name="price"
      :max="1000"
      :step="50"
      from-label="Minimum price"
      to-label="Maximum price"
    />
  </Field>
</template>
