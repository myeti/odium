<script lang="ts">
export const meta = {
  title: 'Your own step',
  description:
    'The frame of the three boxes, for the other steps: a new password, a second factor, an invitation. Brand, title, subtitle, a message (error or notice), your form — a native form with the library’s fields — and a footer.',
  bare: true,
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { AuthBox, Button, Field, SecretInput, useToast } from '@odium-ui/vue'

const toast = useToast()
const password = ref('')
const confirmation = ref('')
</script>

<template>
  <AuthBox :level="4" title="Choose a new password" subtitle="For ada@odium.dev. You’ll stay signed in on this device.">
    <form class="form" @submit.prevent="toast.success('Password changed')">
      <Field label="New password" hint="At least 10 characters">
        <SecretInput v-model="password" autocomplete="new-password" required minlength="10" />
      </Field>
      <Field
        label="Confirm it"
        :error="confirmation && confirmation !== password ? 'The passwords differ.' : undefined"
      >
        <SecretInput v-model="confirmation" autocomplete="new-password" required />
      </Field>
      <Button type="submit" main plain>Change my password</Button>
    </form>
    <template #footer><RouterLink to="/sign-in">Back to sign in</RouterLink></template>
  </AuthBox>
</template>
