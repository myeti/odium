<script lang="ts">
export const meta = {
  title: 'Validation',
  description:
    'required (native, on each radio) or a schema on the picked value. The first radio carries the error, so a failed submit focuses it.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { z } from 'zod'
import { Button, Field, Grid, GridItem, Radioboxes } from '@odium-ui/vue'

const billing = ref<string | null>(null)
const contact = ref<string | null>(null)
const submitted = ref('')

const contactSchema = z
  .string('Choose a contact method')
  .refine((v) => v !== 'Mail', 'Mail is not available in your region')

function onSubmit(event: Event) {
  const data = new FormData(event.target as HTMLFormElement)
  submitted.value = JSON.stringify(Object.fromEntries(data))
}
</script>

<template>
  <form class="form" @submit.prevent="onSubmit">
    <Grid :cols="2">
      <GridItem>
        <Field label="Billing" hint="Required">
          <Radioboxes v-model="billing" name="billing" :options="['Monthly', 'Yearly']" required />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Preferred contact" hint="zod schema">
          <Radioboxes v-model="contact" name="contact" :options="['Email', 'Phone', 'Mail']" :schema="contactSchema" />
        </Field>
      </GridItem>
    </Grid>
    <div class="stack row">
      <Button type="submit" main plain>Submit</Button>
      <output class="text muted small">{{ submitted }}</output>
    </div>
  </form>
</template>
