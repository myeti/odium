<script lang="ts">
export const meta = {
  title: 'Validation',
  description:
    'required, the native type and pattern checks, or a schema. The message shows once the input is left or the form submitted; a valid input with a schema turns green.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { z } from 'zod'
import { Button, Field, Grid, GridItem, StringInput } from '@odium-ui/vue'

const email = ref('')
const slug = ref('')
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
        <Field label="Email" hint="Required, zod schema">
          <StringInput
            v-model="email"
            name="email"
            type="email"
            :schema="z.email('Enter a valid email')"
            required
            placeholder="ada@acme.dev"
          />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Project slug" hint="Native pattern">
          <StringInput
            v-model="slug"
            name="slug"
            pattern="[a-z0-9-]+"
            title="Lowercase letters, digits and dashes"
            placeholder="q4-report"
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
