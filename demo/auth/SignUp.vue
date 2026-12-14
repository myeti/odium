<script setup lang="ts">
// Create an account. Try the demo account's email (already taken), a
// password containing "password" (too weak), then any other: the
// confirmation email is "sent".
import { nextTick, ref, useTemplateRef } from 'vue'
import {
  Announcement,
  AuthBox,
  Button,
  CheckboxInput,
  Field,
  Loader,
  SecretInput,
  StringInput,
  useToast,
} from '@odium-ui/vue'
import AuthPage from './AuthPage.vue'
import DemoBrand from './DemoBrand.vue'
import { register, resend, type Failure } from './server'

const toast = useToast()

const name = ref('')
const email = ref('')
const password = ref('')
const terms = ref(false)
const sent = ref(false)
const loading = ref(false)
const failure = ref<Failure>({})
const notice = ref<string>()
const box = useTemplateRef<{ $el: HTMLElement }>('box')

async function submit() {
  if (loading.value) return
  loading.value = true
  failure.value = {}
  const result = await register(email.value, name.value, password.value)
  loading.value = false
  if (result) failure.value = result
  else {
    sent.value = true
    // The new step's title takes the focus: screen readers announce it.
    await nextTick()
    box.value?.$el.querySelector<HTMLElement>('.auth-box_title')?.focus()
  }
}

async function again() {
  await resend()
  notice.value = 'We sent you a new confirmation email.'
}
</script>

<template>
  <AuthPage>
    <AuthBox v-if="!sent" title="Create your account" subtitle="Start with a free workspace, no card needed.">
      <template #brand><DemoBrand /></template>
      <Announcement v-if="failure.error" danger soft urgent>{{ failure.error }}</Announcement>
      <form class="form" :aria-busy="loading || undefined" @submit.prevent="submit">
        <Field label="Full name" :error="failure.errors?.name">
          <StringInput v-model="name" autocomplete="name" required :readonly="loading" />
        </Field>
        <Field label="Email" :error="failure.errors?.email">
          <StringInput v-model="email" type="email" autocomplete="username" required :readonly="loading" />
        </Field>
        <Field label="Password" hint="At least 8 characters" :error="failure.errors?.password">
          <SecretInput v-model="password" autocomplete="new-password" minlength="8" required :readonly="loading" />
        </Field>
        <Field>
          <CheckboxInput v-model="terms" required :disabled="loading">
            I agree to the
            <a href="#/sign-up" @click.prevent="toast.info('The terms would open here.')">terms</a>
            and the
            <a href="#/sign-up" @click.prevent="toast.info('The privacy policy would open here.')">privacy policy</a>.
          </CheckboxInput>
        </Field>
        <Button type="submit" main plain :aria-busy="loading || undefined">
          <Loader v-if="loading" size="small" label="Creating your account…" />
          <template v-else>Create account</template>
        </Button>
      </form>
      <p class="text muted small center">Already have an account? <RouterLink to="/sign-in">Sign in</RouterLink></p>
    </AuthBox>
    <AuthBox v-else ref="box" title="Check your inbox">
      <template #brand><DemoBrand /></template>
      <template #subtitle>
        We sent a confirmation link to <strong>{{ email }}</strong>. Open it to activate your account.
      </template>
      <Announcement v-if="notice" main soft>{{ notice }}</Announcement>
      <Button soft main @click="again">Resend the email</Button>
      <Button @click="sent = false">Use another email</Button>
      <p class="text muted small center">Confirmed? <RouterLink :to="`/sign-in?email=${email}`">Sign in</RouterLink></p>
    </AuthBox>
  </AuthPage>
</template>
