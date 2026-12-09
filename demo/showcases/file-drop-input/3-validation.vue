<script lang="ts">
export const meta = {
  title: 'Validation',
  description:
    'required, or a schema on the list of files, here a size limit per file. The files are submitted with the form.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { z } from 'zod'
import { Button, Field, FileDropInput, Grid, GridItem } from '@odium-ui/vue'

const attachments = ref<File[]>([])
const avatar = ref<File[]>([])
const submitted = ref('')

// 2 MB per file.
const maxSize = z.array(z.instanceof(File).refine((file) => file.size <= 2 * 1024 ** 2, 'Each file must be under 2 MB'))

function onSubmit(event: Event) {
  const data = new FormData(event.target as HTMLFormElement)
  submitted.value = JSON.stringify(
    [...data.entries()].map(([key, value]) => [key, value instanceof File ? value.name : value]),
  )
}
</script>

<template>
  <form class="form" @submit.prevent="onSubmit">
    <Grid :cols="2">
      <GridItem>
        <Field label="Attachments" hint="Under 2 MB each">
          <FileDropInput v-model="attachments" name="attachments" accept="image/*,.pdf" multiple :schema="maxSize" />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Avatar" hint="Required">
          <FileDropInput v-model="avatar" name="avatar" accept="image/png,image/jpeg" required />
        </Field>
      </GridItem>
    </Grid>
    <div class="stack row">
      <Button type="submit" main plain>Upload</Button>
      <output class="text muted small">{{ submitted }}</output>
    </div>
  </form>
</template>
