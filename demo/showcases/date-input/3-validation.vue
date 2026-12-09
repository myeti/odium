<script lang="ts">
export const meta = {
  title: 'Validation',
  description:
    'min and max bound the picker and the value; a schema adds rules across fields, here an end after the start. Messages show once a field is left, or on submit.',
}
</script>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { z } from 'zod'
import { Button, DateInput, Field, Grid, GridItem } from '@odium-ui/vue'

const today = new Date().toISOString().slice(0, 10)
const start = ref('')
const end = ref('')
const submitted = ref('')

const startSchema = z.iso.date('Pick a date').refine((d) => d >= today, 'Must be today or later')
const endSchema = computed(() =>
  z.iso.date('Pick a date').refine((d) => !start.value || d > start.value, 'Must be after the start date'),
)

function onSubmit(event: Event) {
  const data = new FormData(event.target as HTMLFormElement)
  submitted.value = JSON.stringify(Object.fromEntries(data))
}
</script>

<template>
  <form class="form" @submit.prevent="onSubmit">
    <Grid :cols="2">
      <GridItem>
        <Field label="Start" hint="Today or later">
          <DateInput v-model="start" name="start" :min="today" :schema="startSchema" required />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="End" hint="After the start">
          <DateInput v-model="end" name="end" :min="start || today" :schema="endSchema" required />
        </Field>
      </GridItem>
    </Grid>
    <div class="stack row">
      <Button type="submit" main plain>Book</Button>
      <output class="text muted small">{{ submitted }}</output>
    </div>
  </form>
</template>
