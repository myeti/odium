<script lang="ts">
export const meta = {
  title: 'Validation',
  description:
    'required means at least one checked, with required-message; a schema on the list sets other rules. The first box carries the error, so a failed submit focuses it.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { z } from 'zod'
import { Button, Checkboxes, Field, Grid, GridItem } from '@odium-ui/vue'

const channels = ref<string[]>([])
const interests = ref<string[]>([])
const submitted = ref('')

function onSubmit(event: Event) {
  const data = new FormData(event.target as HTMLFormElement)
  submitted.value = JSON.stringify([...data.entries()])
}
</script>

<template>
  <form class="form" @submit.prevent="onSubmit">
    <Grid :cols="2">
      <GridItem>
        <Field label="Notify me by" hint="Required">
          <Checkboxes
            v-model="channels"
            name="channels"
            :options="['Email', 'SMS', 'Push']"
            required
            required-message="Pick at least one channel"
          />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Interests" hint="At least 2 (zod)">
          <Checkboxes
            v-model="interests"
            name="interests"
            :options="['Design', 'Engineering', 'Marketing', 'Sales']"
            :schema="z.array(z.string()).min(2, 'Pick at least 2 interests')"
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
