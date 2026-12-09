<script lang="ts">
export const meta = {
  title: 'Number values',
  description:
    'Values can be numbers (or objects): the model gets the original values back, in the order they were checked.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Checkboxes, Field } from '@odium-ui/vue'

const permissions = ref<number[]>([1])

const options = [
  { label: 'Read', value: 1 },
  { label: 'Write', value: 2 },
  { label: 'Delete', value: 4 },
]
</script>

<template>
  <Field label="Permissions" :hint="`Value: ${JSON.stringify(permissions)}`">
    <Checkboxes v-model="permissions" name="permissions" :options="options" inline />
  </Field>
</template>
