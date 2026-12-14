<script lang="ts">
export const meta = {
  title: 'A new password',
  description: 'Any other step, built the same way: here, choosing a new password after a reset link.',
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
    <p class="text muted small center"><a href="#/sign-in">Back to sign in</a></p>
  </AuthBox>
</template>
