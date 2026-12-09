<script lang="ts">
export const meta = {
  title: 'Validation',
  description:
    'required, or a schema on the #rrggbb value: here empty is allowed, otherwise the color must be dark. Messages show once the input is left, or on submit.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { z } from 'zod'
import { Button, ColorInput, Field, Grid, GridItem } from '@odium-ui/vue'

const text = ref('')
const background = ref('#f5b544')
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
        <Field label="Text color" hint="Required">
          <ColorInput v-model="text" name="text" placeholder="#rrggbb" required />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Background" hint="Optional, dark">
          <ColorInput
            v-model="background"
            name="background"
            placeholder="#rrggbb"
            :schema="z.string().regex(/^$|^#[0-3]/, 'Pick a dark color')"
            :swatches="['#000', '#16171a', '#1d1e22', '#313238']"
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
