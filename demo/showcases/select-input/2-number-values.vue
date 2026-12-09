<script lang="ts">
export const meta = {
  title: 'Number values',
  description:
    'Option values can be numbers: the form submits their text, but the model gets the original number back.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, SelectInput } from '@odium-ui/vue'

const priority = ref<number | null>(2)

const priorities = [
  { label: 'Low', value: 1 },
  { label: 'Normal', value: 2 },
  { label: 'High', value: 3 },
  { label: 'Urgent', value: 4 },
]
</script>

<template>
  <Field label="Priority" :hint="`Value: ${priority} (${typeof priority})`">
    <SelectInput v-model="priority" name="priority" :options="priorities" />
  </Field>
</template>
