<script setup lang="ts">
// Create an account. Try the demo account's email (already taken), a
// password containing "password" (too weak), then any other: the
// confirmation email is "sent".
import { ref } from 'vue'
import { RegisterBox, useToast } from '@odium-ui/vue'
import AuthPage from './AuthPage.vue'
import DemoBrand from './DemoBrand.vue'
import { register, resend, type Failure } from './server'

const toast = useToast()

const email = ref('')
const sent = ref(false)
const loading = ref(false)
const failure = ref<Failure>({})
const notice = ref<string>()

async function submit(account: { email: string; name?: string; password?: string }) {
  loading.value = true
  failure.value = {}
  notice.value = undefined
  const result = await register(account.email, account.name ?? '', account.password ?? '')
  loading.value = false
  if (result) failure.value = result
  else sent.value = true
}

async function again() {
  await resend()
  notice.value = 'We sent you a new confirmation email.'
}
</script>

<template>
  <AuthPage>
    <RegisterBox
      v-model:email="email"
      v-model:sent="sent"
      subtitle="Start with a free workspace, no card needed."
      name
      password
      :loading="loading"
      :error="failure.error"
      :errors="failure.errors"
      :notice="notice"
      @submit="submit"
      @resend="again"
    >
      <template #brand><DemoBrand /></template>
      <template #terms>
        I agree to the <a href="#/sign-up" @click.prevent="toast.info('The terms would open here.')">terms</a> and the
        <a href="#/sign-up" @click.prevent="toast.info('The privacy policy would open here.')">privacy policy</a>.
      </template>
      <template #footer>
        <template v-if="sent">Confirmed? <RouterLink :to="`/sign-in?email=${email}`">Sign in</RouterLink></template>
        <template v-else>Already have an account? <RouterLink to="/sign-in">Sign in</RouterLink></template>
      </template>
    </RegisterBox>
  </AuthPage>
</template>
