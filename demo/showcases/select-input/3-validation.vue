<script lang="ts">
export const meta = {
  title: 'Validation',
  description:
    'required refuses the empty placeholder choice; a schema checks the value itself. Messages show once the select is left, or on submit.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { z } from 'zod'
import { Button, Field, Grid, GridItem, SelectInput } from '@odium-ui/vue'

const team = ref<string | null>(null)
const priority = ref<number | null>(4)
const submitted = ref('')

const priorities = [
  { label: 'Low', value: 1 },
  { label: 'Normal', value: 2 },
  { label: 'High', value: 3 },
  { label: 'Urgent', value: 4 },
]

function onSubmit(event: Event) {
  const data = new FormData(event.target as HTMLFormElement)
  submitted.value = JSON.stringify(Object.fromEntries(data))
}
</script>

<template>
  <form class="form" @submit.prevent="onSubmit">
    <Grid :cols="2">
      <GridItem>
        <Field label="Team" hint="Required">
          <SelectInput
            v-model="team"
            name="team"
            :options="['Design', 'Engineering', 'Marketing', 'Sales']"
            placeholder="Choose a team"
            required
          />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Priority" hint="zod schema">
          <SelectInput
            v-model="priority"
            name="priority"
            :options="priorities"
            :schema="z.number().max(3, 'Urgent requires a manager')"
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
