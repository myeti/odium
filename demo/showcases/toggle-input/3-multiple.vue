<script lang="ts">
export const meta = {
  title: 'Multiple',
  description: 'Several selected segments, toggled with a click or Space: the value is then a list.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, ToggleInput } from '@odium-ui/vue'

const days = ref<string[]>(['mon', 'tue', 'wed', 'thu', 'fri'])

const weekDays = [
  { label: 'Mon', value: 'mon' },
  { label: 'Tue', value: 'tue' },
  { label: 'Wed', value: 'wed' },
  { label: 'Thu', value: 'thu' },
  { label: 'Fri', value: 'fri' },
  { label: 'Sat', value: 'sat' },
  { label: 'Sun', value: 'sun' },
]
</script>

<template>
  <Field label="Working days" :hint="days.join(', ') || 'None'">
    <ToggleInput v-model="days" name="days" :options="weekDays" multiple />
  </Field>
</template>
