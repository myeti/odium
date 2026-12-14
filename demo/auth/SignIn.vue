<script setup lang="ts">
// Sign in with a password. Try the demo account, a wrong password (five
// times locks the account), or a malformed email.
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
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
import { KeyRound, Mail } from '@lucide/vue'
import AuthPage from './AuthPage.vue'
import DemoBrand from './DemoBrand.vue'
import { demoAccount, signIn, type Failure } from './server'

const route = useRoute()
const router = useRouter()
const toast = useToast()

const email = ref(typeof route.query.email === 'string' ? route.query.email : '')
const password = ref('')
const remember = ref(false)
const loading = ref(false)
const failure = ref<Failure>({})

async function submit() {
  if (loading.value) return
  loading.value = true
  failure.value = {}
  const result = await signIn(email.value, password.value)
  loading.value = false
  if (result) failure.value = result
  else {
    toast.success(`Welcome back, ${demoAccount.name}.`)
    router.push('/overview')
  }
}
</script>

<template>
  <AuthPage>
    <AuthBox title="Sign in" subtitle="Welcome back to mission control.">
      <template #brand><DemoBrand /></template>
      <Announcement v-if="failure.error" danger soft urgent>{{ failure.error }}</Announcement>
      <Announcement v-else main soft>Demo account: {{ demoAccount.email }} / {{ demoAccount.password }}</Announcement>
      <form class="form" :aria-busy="loading || undefined" @submit.prevent="submit">
        <Field label="Email" :error="failure.errors?.email">
          <StringInput v-model="email" type="email" autocomplete="username" required :readonly="loading" />
        </Field>
        <Field label="Password" :error="failure.errors?.password">
          <SecretInput v-model="password" autocomplete="current-password" required :readonly="loading" />
        </Field>
        <div class="stack row between">
          <CheckboxInput v-model="remember" label="Remember me" :disabled="loading" />
          <RouterLink to="/magic-link">Forgot password?</RouterLink>
        </div>
        <Button type="submit" main plain :aria-busy="loading || undefined">
          <Loader v-if="loading" size="small" label="Signing in…" />
          <template v-else>Sign in</template>
        </Button>
      </form>
      <p class="divider">or</p>
      <Button soft :icon-left="KeyRound" @click="toast.info('Single sign-on isn’t part of the demo.')">
        Continue with single sign-on
      </Button>
      <Button soft :icon-left="Mail" to="/magic-link">Email me a sign-in link</Button>
      <p class="text muted small center">No account yet? <RouterLink to="/sign-up">Create one</RouterLink></p>
    </AuthBox>
  </AuthPage>
</template>
