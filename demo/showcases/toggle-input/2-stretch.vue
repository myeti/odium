<script lang="ts">
export const meta = {
  title: 'Stretch',
  description: 'The segments share the full width. An option can be disabled.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, ToggleInput } from '@odium-ui/vue'

const view = ref<string | null>('list')

const views = [
  { label: 'List', value: 'list' },
  { label: 'Board', value: 'board' },
  { label: 'Timeline', value: 'timeline', disabled: true },
]
</script>

<template>
  <Field label="View" hint="Timeline: coming soon">
    <ToggleInput v-model="view" name="view" :options="views" stretch />
  </Field>
</template>
