<script lang="ts">
export const meta = {
  title: 'Validation',
  description:
    'Native bounds and required, or a schema on the number. Messages show once the input is left, or on submit.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { z } from 'zod'
import { Button, Field, Grid, GridItem, NumberInput } from '@odium-ui/vue'

const seats = ref<number | null>(null)
const budget = ref<number | null>(null)
const submitted = ref('')

function onSubmit(event: Event) {
  const data = new FormData(event.target as HTMLFormElement)
  submitted.value = JSON.stringify(Object.fromEntries(data))
}
</script>

<template>
  <form class="form" @submit.prevent="onSubmit">
    <Grid :cols="2">
      <GridItem>
        <Field label="Seats" hint="Required, 1 to 50">
          <NumberInput v-model="seats" name="seats" :min="1" :max="50" required />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Monthly budget" hint="zod schema">
          <NumberInput
            v-model="budget"
            name="budget"
            :step="0.01"
            :stepper="false"
            :schema="z.number('Enter a budget').positive('Must be positive').max(10000, '€10,000 at most')"
            placeholder="0.00"
          >
            <template #right>€</template>
          </NumberInput>
        </Field>
      </GridItem>
    </Grid>
    <div class="stack row">
      <Button type="submit" main plain>Submit</Button>
      <output class="text muted small">{{ submitted }}</output>
    </div>
  </form>
</template>
