<script setup lang="ts">
// Sign in with a link, or the code it carries: 123456 signs in, 000000 is
// expired, any other is wrong (five wrong codes need a new link).
import { nextTick, ref, useTemplateRef } from 'vue'
import { useRouter } from 'vue-router'
import { Announcement, AuthBox, Button, Field, Loader, StringInput, useToast } from '@odium-ui/vue'
import AuthPage from './AuthPage.vue'
import DemoBrand from './DemoBrand.vue'
import { demoCode, resend, sendLink, verifyCode, type Failure } from './server'

const router = useRouter()
const toast = useToast()

const email = ref('')
const code = ref('')
const sent = ref(false)
const loading = ref(false)
const failure = ref<Failure>({})
const notice = ref<string>()
const box = useTemplateRef<{ $el: HTMLElement }>('box')

async function submit() {
  if (loading.value) return
  loading.value = true
  failure.value = {}
  const result = await sendLink(email.value)
  loading.value = false
  if (result) failure.value = result
  else {
    notice.value = `Demo: the code is ${demoCode} (000000 is an expired one).`
    code.value = ''
    sent.value = true
    // The code field takes the focus: the new step is announced with it.
    await nextTick()
    box.value?.$el.querySelector<HTMLElement>('input')?.focus()
  }
}

async function verify() {
  if (loading.value) return
  loading.value = true
  failure.value = {}
  const result = await verifyCode(code.value)
  loading.value = false
  if (result) failure.value = result
  else {
    toast.success('You’re signed in.')
    router.push('/overview')
  }
}

async function again() {
  failure.value = {}
  code.value = ''
  await resend()
  notice.value = `We sent you a new link. Demo: the code is still ${demoCode}.`
}
</script>

<template>
  <AuthPage>
    <AuthBox v-if="!sent" title="Sign in with a link" subtitle="No password: we email you a link that signs you in.">
      <template #brand><DemoBrand /></template>
      <Announcement v-if="failure.error" danger soft urgent>{{ failure.error }}</Announcement>
      <form class="form" :aria-busy="loading || undefined" @submit.prevent="submit">
        <Field label="Email" :error="failure.errors?.email">
          <StringInput v-model="email" type="email" autocomplete="email" required :readonly="loading" />
        </Field>
        <Button type="submit" main plain :aria-busy="loading || undefined">
          <Loader v-if="loading" size="small" label="Sending the link…" />
          <template v-else>Send me a sign-in link</template>
        </Button>
      </form>
      <p class="text muted small center">Prefer a password? <RouterLink to="/sign-in">Sign in with it</RouterLink></p>
    </AuthBox>
    <AuthBox v-else ref="box" title="Check your inbox">
      <template #brand><DemoBrand /></template>
      <template #subtitle>
        We sent a sign-in link to <strong>{{ email }}</strong>.
      </template>
      <Announcement v-if="failure.error" danger soft urgent>{{ failure.error }}</Announcement>
      <Announcement v-else-if="notice" main soft>{{ notice }}</Announcement>
      <form class="form" :aria-busy="loading || undefined" @submit.prevent="verify">
        <Field label="Or enter the code from the email" hint="6 digits" :error="failure.errors?.code">
          <StringInput
            v-model="code"
            inputmode="numeric"
            autocomplete="one-time-code"
            maxlength="6"
            pattern="[0-9]{6}"
            required
            :readonly="loading"
          />
        </Field>
        <Button type="submit" main plain :aria-busy="loading || undefined">
          <Loader v-if="loading" size="small" label="Verifying…" />
          <template v-else>Verify</template>
        </Button>
      </form>
      <hr class="divider" />
      <Button soft main @click="again">Send a new link</Button>
      <Button @click="sent = false">Use another email</Button>
    </AuthBox>
  </AuthPage>
</template>
