<script lang="ts">
export const meta = {
  title: 'Validation',
  description:
    'A schema on the pair of values, here a minimum gap. Both thumbs submit under the same name, the minimum first.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { z } from 'zod'
import { Button, Field, RangeInput } from '@odium-ui/vue'

const age = ref<[number, number]>([25, 30])
const submitted = ref('')

const gap = z.tuple([z.number(), z.number()]).refine(([a, b]) => b - a >= 10, 'Pick a range of at least 10 years')

function onSubmit(event: Event) {
  const data = new FormData(event.target as HTMLFormElement)
  submitted.value = JSON.stringify([...data.entries()])
}
</script>

<template>
  <form class="form" @submit.prevent="onSubmit">
    <Field label="Age" hint="18 to 99, at least 10 years apart">
      <RangeInput v-model="age" name="age" :min="18" :max="99" :schema="gap" />
    </Field>
    <div class="stack row">
      <Button type="submit" main plain>Submit</Button>
      <output class="text muted small">{{ submitted }}</output>
    </div>
  </form>
</template>
