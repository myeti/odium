<script lang="ts">
export const meta = {
  title: 'Validation',
  description:
    'Password rules as a schema, and a confirmation whose schema compares it with the first one. Errors show once a field is left, or all at once on submit.',
}
</script>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { z } from 'zod'
import { Button, Field, Grid, GridItem, SecretInput } from '@odium-ui/vue'

const password = ref('')
const confirmation = ref('')
const submitted = ref('')

const rules = z.string().min(12, 'Use at least 12 characters').regex(/\d/, 'Add at least one digit')
const matches = computed(() => z.string().refine((v) => v === password.value, "The passwords don't match"))

function onSubmit(event: Event) {
  const data = new FormData(event.target as HTMLFormElement)
  submitted.value = JSON.stringify(Object.fromEntries(data))
}
</script>

<template>
  <form class="form" @submit.prevent="onSubmit">
    <Grid :cols="2">
      <GridItem>
        <Field label="New password" hint="12 characters, one digit">
          <SecretInput v-model="password" name="password" autocomplete="new-password" :schema="rules" required />
        </Field>
      </GridItem>
      <GridItem>
        <Field label="Confirm password">
          <SecretInput
            v-model="confirmation"
            name="confirmation"
            autocomplete="new-password"
            :schema="matches"
            required
          />
        </Field>
      </GridItem>
    </Grid>
    <div class="stack row">
      <Button type="submit" main plain>Change password</Button>
      <output class="text muted small">{{ submitted }}</output>
    </div>
  </form>
</template>
