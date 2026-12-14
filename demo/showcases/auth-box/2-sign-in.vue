<script lang="ts">
export const meta = {
  title: 'Sign in',
  description:
    'A native form with an email and a password, validated by the browser on submit; “Remember me” and “Forgot password?”, single sign-on after a Divider, the way to sign up below. While the app checks the credentials, the button shows a Loader. Try it: any password is wrong here.',
  bare: true,
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { KeyRound } from '@lucide/vue'
import { Announcement, AuthBox, Button, CheckboxInput, Field, Loader, SecretInput, StringInput } from '@odium-ui/vue'

const email = ref('')
const password = ref('')
const remember = ref(false)
const loading = ref(false)
const error = ref<string>()

function signIn() {
  if (loading.value) return
  loading.value = true
  error.value = undefined
  // demo
  setTimeout(() => {
    loading.value = false
    error.value = 'Wrong email or password.'
  }, 900)
  // /demo
}
</script>

<template>
  <AuthBox :level="4" title="Sign in" subtitle="Welcome back to mission control.">
    <Announcement v-if="error" danger soft urgent>{{ error }}</Announcement>
    <form class="form" @submit.prevent="signIn">
      <Field label="Email">
        <StringInput v-model="email" type="email" autocomplete="username" required :readonly="loading" />
      </Field>
      <Field label="Password">
        <SecretInput v-model="password" autocomplete="current-password" required :readonly="loading" />
      </Field>
      <div class="stack row between">
        <CheckboxInput v-model="remember" label="Remember me" />
        <a href="#/magic-link">Forgot password?</a>
      </div>
      <Button type="submit" main plain :aria-busy="loading || undefined">
        <Loader v-if="loading" size="small" label="Signing in…" />
        <template v-else>Sign in</template>
      </Button>
    </form>
    <p class="divider">or</p>
    <Button soft :icon-left="KeyRound">Continue with single sign-on</Button>
    <p class="text muted small center">No account yet? <a href="#/sign-up">Create one</a></p>
  </AuthBox>
</template>
