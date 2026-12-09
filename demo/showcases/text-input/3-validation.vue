<script lang="ts">
export const meta = {
  title: 'Validation',
  description:
    'A length limit as a schema, with the count in the hint. The message shows once the textarea is left, or on submit.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { z } from 'zod'
import { Button, Field, TextInput } from '@odium-ui/vue'

const bio = ref('')
const submitted = ref('')

function onSubmit(event: Event) {
  const data = new FormData(event.target as HTMLFormElement)
  submitted.value = JSON.stringify(Object.fromEntries(data))
}
</script>

<template>
  <form class="form" @submit.prevent="onSubmit">
    <Field label="Bio" :hint="`${bio.length} / 280`">
      <TextInput
        v-model="bio"
        name="bio"
        :schema="z.string().min(20, 'Write at least 20 characters').max(280, 'Keep it under 280 characters')"
        required
        placeholder="Tell us about yourself"
      />
    </Field>
    <div class="stack row">
      <Button type="submit" main plain>Save</Button>
      <output class="text muted small">{{ submitted }}</output>
    </div>
  </form>
</template>
