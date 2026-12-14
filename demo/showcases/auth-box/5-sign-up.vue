<script lang="ts">
export const meta = {
  title: 'Sign up',
  description:
    'A name, an email, a password with its rule in the hint and in minlength, a required consent. Once the app has created the account: “Check your inbox”.',
  bare: true,
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { AuthBox, Button, CheckboxInput, Field, SecretInput, StringInput } from '@odium-ui/vue'

const name = ref('')
const email = ref('')
const password = ref('')
const terms = ref(false)
const sent = ref(false)
</script>

<template>
  <AuthBox v-if="!sent" :level="4" title="Create your account" subtitle="Start with a free workspace.">
    <form class="form" @submit.prevent="sent = true">
      <Field label="Full name">
        <StringInput v-model="name" autocomplete="name" required />
      </Field>
      <Field label="Email">
        <StringInput v-model="email" type="email" autocomplete="username" required />
      </Field>
      <Field label="Password" hint="At least 8 characters">
        <SecretInput v-model="password" autocomplete="new-password" minlength="8" required />
      </Field>
      <Field>
        <CheckboxInput v-model="terms" required>
          I agree to the <a href="#/sign-up">terms</a> and the <a href="#/sign-up">privacy policy</a>.
        </CheckboxInput>
      </Field>
      <Button type="submit" main plain>Create account</Button>
    </form>
    <p class="text muted small center">Already have an account? <a href="#/sign-in">Sign in</a></p>
  </AuthBox>
  <AuthBox v-else :level="4" title="Check your inbox">
    <template #subtitle>
      We sent a confirmation link to <strong>{{ email }}</strong>. Open it to activate your account.
    </template>
    <Button soft main>Resend the email</Button>
    <Button @click="sent = false">Use another email</Button>
  </AuthBox>
</template>
