<script lang="ts">
export const meta = {
  title: 'Validation',
  description:
    'required, or a schema on the list of files (count, size, type). The files are submitted with the form, as with a native file input.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { z } from 'zod'
import { Button, Field, FileInput, Grid, GridItem } from '@odium-ui/vue'

const resume = ref<File[]>([])
const photos = ref<File[]>([])
const submitted = ref('')

const maxPhotos = z.array(z.instanceof(File)).max(3, 'At most 3 photos')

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
        <Field label="Resume" hint="Required">
          <FileInput v-model="resume" name="resume" accept=".pdf,application/pdf" required />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Photos" hint="Up to 3 images">
          <FileInput v-model="photos" name="photos" accept="image/*" multiple :schema="maxPhotos" />
        </Field>
      </GridItem>
    </Grid>
    <div class="stack row">
      <Button type="submit" main plain>Apply</Button>
      <output class="text muted small">{{ submitted }}</output>
    </div>
  </form>
</template>
