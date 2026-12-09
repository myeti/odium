<script lang="ts">
export const meta = {
  title: 'Validation',
  description:
    'required: the box must be checked to submit, the message shows under it. Unchecked, nothing is submitted; checked, the value is on.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, CheckboxInput, Field } from '@odium-ui/vue'

const terms = ref(false)
const newsletter = ref(true)
const submitted = ref('')

function onSubmit(event: Event) {
  const data = new FormData(event.target as HTMLFormElement)
  submitted.value = JSON.stringify(Object.fromEntries(data))
}
</script>

<template>
  <form class="form" @submit.prevent="onSubmit">
    <Field>
      <CheckboxInput v-model="terms" name="terms" required>
        I accept the <a href="#terms">terms of service</a>
      </CheckboxInput>
    </Field>
    <Field>
      <CheckboxInput v-model="newsletter" name="newsletter" label="Send me the monthly newsletter" />
    </Field>
    <div class="stack row">
      <Button type="submit" main plain>Create account</Button>
      <output class="text muted small">{{ submitted }}</output>
    </div>
  </form>
</template>
