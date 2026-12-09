<script setup lang="ts">
// Sign in with a link, or the code it carries: 123456 signs in, 000000 is
// expired, any other is wrong (five wrong codes need a new link).
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { MagicLinkBox, useToast } from '@odium-ui/vue'
import AuthPage from './AuthPage.vue'
import DemoBrand from './DemoBrand.vue'
import { demoCode, resend, sendLink, verifyCode, type Failure } from './server'

const router = useRouter()
const toast = useToast()

const email = ref('')
const sent = ref(false)
const loading = ref(false)
const failure = ref<Failure>({})
const notice = ref<string>()

async function submit(request: { email: string }) {
  loading.value = true
  failure.value = {}
  const result = await sendLink(request.email)
  loading.value = false
  if (result) failure.value = result
  else {
    notice.value = `Demo: the code is ${demoCode} (000000 is an expired one).`
    sent.value = true
  }
}

async function verify(attempt: { code: string }) {
  loading.value = true
  failure.value = {}
  const result = await verifyCode(attempt.code)
  loading.value = false
  if (result) failure.value = result
  else {
    toast.success('You’re signed in.')
    router.push('/overview')
  }
}

async function again() {
  failure.value = {}
  await resend()
  notice.value = `We sent you a new link. Demo: the code is still ${demoCode}.`
}
</script>

<template>
  <AuthPage>
    <MagicLinkBox
      v-model:email="email"
      v-model:sent="sent"
      subtitle="No password: we email you a link that signs you in."
      otp
      :loading="loading"
      :error="failure.error"
      :errors="failure.errors"
      :notice="sent ? notice : undefined"
      @submit="submit"
      @verify="verify"
      @resend="again"
    >
      <template #brand><DemoBrand /></template>
      <template #footer>Prefer a password? <RouterLink to="/sign-in">Sign in with it</RouterLink></template>
    </MagicLinkBox>
  </AuthPage>
</template>
