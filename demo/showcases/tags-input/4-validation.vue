<script lang="ts">
export const meta = {
  title: 'Validation',
  description:
    'A schema on the list of tags (how many, and each one), and required with required-message. Each tag is submitted as a hidden input under the name.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { z } from 'zod'
import { Button, Field, Grid, GridItem, TagsInput } from '@odium-ui/vue'

const keywords = ref<string[]>([])
const recipients = ref<string[]>([])
const submitted = ref('')

const keywordsSchema = z.array(z.string().max(20, 'Keywords are 20 characters max')).max(5, 'At most 5 keywords')
const recipientsSchema = z.array(z.email('Each recipient must be an email'))

function onSubmit(event: Event) {
  const data = new FormData(event.target as HTMLFormElement)
  submitted.value = JSON.stringify([...data.entries()])
}
</script>

<template>
  <form class="form" @submit.prevent="onSubmit">
    <Grid :cols="2">
      <GridItem>
        <Field label="Keywords" hint="At most 5">
          <TagsInput v-model="keywords" name="keywords" :schema="keywordsSchema" placeholder="dashboard, charts…" />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Recipients" hint="Emails">
          <TagsInput
            v-model="recipients"
            name="recipients"
            :separators="['Enter', ' ', ',']"
            :schema="recipientsSchema"
            required
            required-message="Add at least one recipient"
            placeholder="ada@acme.dev"
          />
        </Field>
      </GridItem>
    </Grid>
    <div class="stack row">
      <Button type="submit" main plain>Send</Button>
      <output class="text muted small">{{ submitted }}</output>
    </div>
  </form>
</template>
