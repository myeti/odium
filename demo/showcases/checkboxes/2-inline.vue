<script lang="ts">
export const meta = {
  title: 'Inline',
  description: 'Options on one row, wrapping: for short labels.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Checkboxes, Field } from '@odium-ui/vue'

const days = ref<string[]>(['Mon', 'Tue', 'Wed', 'Thu', 'Fri'])
</script>

<template>
  <Field label="Working days">
    <Checkboxes v-model="days" name="days" :options="['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']" inline />
  </Field>
</template>
