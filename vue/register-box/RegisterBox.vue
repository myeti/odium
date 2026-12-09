<script setup lang="ts">
// Create an account with an email — plus a name, a password and a consent
// when asked. The box validates the fields and emits `submit`; the app
// creates the account and drives the result: `loading`, `error`, `errors`
// (an email already taken…), then `sent` once the confirmation email is
// on its way. From there the user can resend it (`resend`, after a delay) or
// go back to change the email.
import { computed, nextTick, ref, useTemplateRef, watch, type Component } from 'vue'
import { fill, format, registerLabels, type RegisterLabels } from '../../utils'
import AuthBox from '../auth-box/AuthBox.vue'
import Button from '../button/Button.vue'
import CheckboxInput from '../checkbox-input/CheckboxInput.vue'
import Field from '../field/Field.vue'
import SecretInput from '../secret-input/SecretInput.vue'
import StringInput from '../string-input/StringInput.vue'
import Icon from '../_internal/Icon.vue'
import { useCountdown } from '../_internal/useCountdown'

defineOptions({ name: 'OdRegisterBox' })

const props = withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    icon?: string | Component
    level?: 1 | 2 | 3 | 4 | 5 | 6
    loading?: boolean
    error?: string
    notice?: string
    errors?: { name?: string; email?: string; password?: string }
    // Also ask for a name.
    name?: boolean
    // Also ask for a password (its minimum length: `passwordMinLength`).
    password?: boolean
    passwordMinLength?: number
    // Seconds before the confirmation email can be sent again.
    resendDelay?: number
    labels?: Partial<RegisterLabels>
  }>(),
  { title: 'Create your account', level: 1, icon: undefined, passwordMinLength: 8, resendDelay: 30 },
)

const emit = defineEmits<{
  submit: [account: { email: string; name?: string; password?: string }]
  resend: [account: { email: string }]
}>()

const email = defineModel<string>('email', { default: '' })
// The confirmation email is sent.
const sent = defineModel<boolean>('sent', { default: false })
const fullName = ref('')
const secret = ref('')
const accepted = ref(false)
const text = computed(() => ({ ...registerLabels, ...props.labels }))

const root = useTemplateRef<{ $el: HTMLElement }>('root')
const countdown = useCountdown(() => props.resendDelay)
if (sent.value) countdown.start()

// A new step: the focus follows, so it's announced.
watch(sent, async (now) => {
  if (now) countdown.start()
  else countdown.stop()
  await nextTick()
  const el = root.value?.$el
  ;(now ? el?.querySelector<HTMLElement>('.auth-box_title') : el?.querySelector<HTMLElement>('input'))?.focus()
})

async function submit() {
  if (props.loading) return
  // A value set just before (a password manager filling and submitting in
  // one go) reaches the bound `email` on the next render.
  await nextTick()
  emit('submit', {
    email: email.value,
    ...(props.name && { name: fullName.value }),
    ...(props.password && { password: secret.value }),
  })
}

async function resend() {
  if (props.loading || countdown.remaining.value > 0) return
  countdown.start()
  await nextTick()
  emit('resend', { email: email.value })
}
</script>

<template>
  <AuthBox v-if="sent" ref="root" :title="text.sentTitle" :level="level" :error="error" :notice="notice">
    <template v-if="$slots.brand" #brand><slot name="brand" /></template>
    <template #icon><Icon name="mail" /></template>
    <p class="auth-box_text">
      <template v-for="(part, index) in fill(text.sentText, { email })" :key="index">
        <strong v-if="part.value">{{ part.text }}</strong>
        <template v-else>{{ part.text }}</template>
      </template>
    </p>
    <div class="auth-box_actions">
      <Button
        soft
        main
        :aria-disabled="loading || countdown.remaining.value > 0 || undefined"
        :aria-busy="loading || undefined"
        @click="resend"
      >
        <template v-if="loading" #left><Icon name="spinner" /></template>
        <template #default>{{
          countdown.remaining.value > 0 ? format(text.resendIn, { seconds: countdown.remaining.value }) : text.resend
        }}</template>
      </Button>
      <Button @click="sent = false">{{ text.back }}</Button>
    </div>
    <template v-if="$slots.footer" #footer><slot name="footer" /></template>
  </AuthBox>
  <AuthBox
    v-else
    ref="root"
    :title="title"
    :subtitle="subtitle"
    :icon="icon"
    :level="level"
    :error="error"
    :notice="notice"
  >
    <template v-if="$slots.brand" #brand><slot name="brand" /></template>
    <form class="form auth-box_form" :aria-busy="loading || undefined" @submit.prevent="submit">
      <Field v-if="name" :label="text.name" :error="errors?.name">
        <StringInput v-model="fullName" autocomplete="name" required :readonly="loading" />
      </Field>
      <Field :label="text.email" :error="errors?.email">
        <StringInput
          v-model="email"
          type="email"
          :autocomplete="password ? 'username' : 'email'"
          required
          :readonly="loading"
        />
      </Field>
      <Field
        v-if="password"
        :label="text.password"
        :hint="format(text.passwordHint, { min: passwordMinLength })"
        :error="errors?.password"
      >
        <SecretInput
          v-model="secret"
          autocomplete="new-password"
          required
          :minlength="passwordMinLength"
          :reveal-label="text.reveal"
          :readonly="loading"
        />
      </Field>
      <!-- Consent: required, its label is the slot (with links to the terms). -->
      <Field v-if="$slots.terms">
        <CheckboxInput v-model="accepted" required :disabled="loading"><slot name="terms" /></CheckboxInput>
      </Field>
      <Button
        class="auth-box_submit"
        type="submit"
        main
        plain
        :aria-disabled="loading || undefined"
        :aria-busy="loading || undefined"
      >
        <template v-if="loading" #left><Icon name="spinner" /></template>
        <template #default>{{ loading ? text.submitting : text.submit }}</template>
      </Button>
    </form>
    <template v-if="$slots.providers">
      <p class="auth-box_divider">{{ text.or }}</p>
      <div class="auth-box_providers"><slot name="providers" /></div>
    </template>
    <template v-if="$slots.footer" #footer><slot name="footer" /></template>
  </AuthBox>
</template>
