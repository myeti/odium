<script lang="ts">
export const meta = {
  title: 'Validation',
  description:
    'required, so that a segment is picked, or a schema, here on the selected list. Messages show on submit, or once the control is left.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { z } from 'zod'
import { Button, Field, Grid, GridItem, ToggleInput } from '@odium-ui/vue'

const plan = ref<string | null>(null)
const days = ref<string[]>(['Sat'])
const submitted = ref('')

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function onSubmit(event: Event) {
  const data = new FormData(event.target as HTMLFormElement)
  submitted.value = JSON.stringify([...data.entries()])
}
</script>

<template>
  <form class="form" @submit.prevent="onSubmit">
    <Grid :cols="2">
      <GridItem>
        <Field label="Plan" hint="Required">
          <ToggleInput v-model="plan" name="plan" :options="['Starter', 'Team', 'Enterprise']" required />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="On-call days" hint="At least 3 (zod)">
          <ToggleInput
            v-model="days"
            name="days"
            :options="weekDays"
            multiple
            :schema="z.array(z.string()).min(3, 'Pick at least 3 days')"
          />
        </Field>
      </GridItem>
    </Grid>
    <div class="stack row">
      <Button type="submit" main plain>Submit</Button>
      <output class="text muted small">{{ submitted }}</output>
    </div>
  </form>
</template>
