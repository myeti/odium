<script lang="ts">
export const meta = {
  title: 'Error',
  description:
    "The error prop, for a message from the server: always shown, it marks the control invalid but doesn't block submission. Clear it when the value changes.",
}
</script>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { Field, StringInput } from '@odium-ui/vue'

const taken = ['ada', 'grace', 'alan']
const username = ref('ada')
const error = ref<string>()

watch(
  username,
  (value) => (error.value = taken.includes(value.trim().toLowerCase()) ? 'This username is taken' : undefined),
  { immediate: true },
)
</script>

<template>
  <Field label="Username" hint="Try another name" :error="error">
    <StringInput v-model="username" name="username" />
  </Field>
</template>
