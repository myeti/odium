<script lang="ts">
export const meta = {
  title: 'Validation',
  description:
    'required is handled by the component, with required-message; the value is submitted as hidden inputs, one per value with multiple. A submit with an empty one focuses it.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, Combobox, Field, Grid, GridItem } from '@odium-ui/vue'

const team = ref<string | null>(null)
const reviewers = ref<string[]>([])
const submitted = ref('')

const people = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Linus Torvalds', 'Margaret Hamilton']

function reset() {
  team.value = null
  reviewers.value = []
  submitted.value = ''
}

function onSubmit(event: Event) {
  const data = new FormData(event.target as HTMLFormElement)
  submitted.value = JSON.stringify([...data.entries()])
}
</script>

<template>
  <form class="form" @submit.prevent="onSubmit">
    <Grid :cols="2">
      <GridItem>
        <Field label="Team">
          <Combobox v-model="team" name="team" :options="['Design', 'Engineering', 'Marketing', 'Sales']" required />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Reviewers" hint="At least one">
          <Combobox
            v-model="reviewers"
            name="reviewers"
            :options="people"
            multiple
            clearable
            required
            required-message="Pick at least one reviewer"
          />
        </Field>
      </GridItem>
    </Grid>
    <div class="stack row">
      <Button type="submit" main plain>Submit</Button>
      <Button type="button" @click="reset">Reset</Button>
      <output class="text muted small">{{ submitted }}</output>
    </div>
  </form>
</template>
