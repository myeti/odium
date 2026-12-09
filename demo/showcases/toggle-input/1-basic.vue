<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'A segmented control: one choice among 2 to 5 short options, all visible, as tall as a button. For switching a view or a period; arrow keys move the choice.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, ToggleInput } from '@odium-ui/vue'

const period = ref<string | null>('week')

const periods = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
]
</script>

<template>
  <Field label="Period" :hint="`Value: ${period}`">
    <ToggleInput v-model="period" name="period" :options="periods" />
  </Field>
</template>
