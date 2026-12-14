<script lang="ts">
export const meta = {
  title: 'Validation',
  description:
    'Controls validate their value with required, native constraints or a schema (zod or any Standard Schema). The Field shows the message once the control is left, or on submit; submit only fires when every control is valid.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { z } from 'zod'
import { Button, Field, Grid, GridItem, StringInput } from '@odium-ui/vue'
import { AtSign } from '@lucide/vue'

const email = ref('')
const username = ref('')
const website = ref('')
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
            :icon="AtSign"
            :schema="z.email('Enter a valid email')"
            required
            placeholder="ada@acme.dev"
          />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Username" hint="3 to 16 letters or digits">
          <StringInput
            v-model="username"
            name="username"
            :schema="
              z
                .string()
                .min(3, 'At least 3 characters')
                .max(16, '16 characters at most')
                .regex(/^[a-z0-9]*$/i, 'Letters and digits only')
            "
            required
          />
        </Field>
      </GridItem>
      <GridItem :span-cols="2">
        <Field label="Website" hint="Native constraint: type=url">
          <StringInput v-model="website" name="website" type="url" placeholder="https://acme.dev" />
        </Field>
      </GridItem>
    </Grid>
    <div class="stack row">
      <Button type="submit" main plain>Submit</Button>
      <output class="text muted small">{{ submitted }}</output>
    </div>
  </form>
  <!-- demo -->
  <p class="text muted small">
    A native <code>&lt;form class="form"&gt;</code>, no Form component. Don't add <code>novalidate</code>: it turns the
    check on submit off. Without a schema, the browser's own (localized) messages are shown.
  </p>
  <!-- /demo -->
</template>
