<script setup lang="ts">
// Sign in with a password. Try the demo account, a wrong password (five
// times locks the account), or a malformed email.
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Button, LoginBox, useToast } from '@odium-ui/vue'
import { KeyRound, Mail } from '@lucide/vue'
import AuthPage from './AuthPage.vue'
import DemoBrand from './DemoBrand.vue'
import { demoAccount, signIn, type Failure } from './server'

const route = useRoute()
const router = useRouter()
const toast = useToast()

const email = ref(typeof route.query.email === 'string' ? route.query.email : '')
const loading = ref(false)
const failure = ref<Failure>({})

async function submit(credentials: { email: string; password: string }) {
  loading.value = true
  failure.value = {}
  const result = await signIn(credentials.email, credentials.password)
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
    <LoginBox
      v-model:email="email"
      subtitle="Welcome back to mission control."
      :loading="loading"
      :error="failure.error"
      :errors="failure.errors"
      :notice="failure.error ? undefined : `Demo account: ${demoAccount.email} / ${demoAccount.password}`"
      remember
      forgot-to="/magic-link"
      @submit="submit"
    >
      <template #brand><DemoBrand /></template>
      <template #providers>
        <Button soft :icon-left="KeyRound" @click="toast.info('Single sign-on isn’t part of the demo.')">
          Continue with single sign-on
        </Button>
        <Button soft :icon-left="Mail" to="/magic-link">Email me a sign-in link</Button>
      </template>
      <template #footer>No account yet? <RouterLink to="/sign-up">Create one</RouterLink></template>
    </LoginBox>
  </AuthPage>
</template>
