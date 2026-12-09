<script setup lang="ts">
// Sign in without a password: the user gives an email, the app sends a link
// (`submit`), then sets `sent`. With `otp`, the email also carries a code to
// type instead (`verify`): for another device, or a link that can't be
// opened. The app drives the result: `loading` while it waits, `error` /
// `errors.code` for a wrong or expired code, `notice` for a new email sent.
// The email can be sent again after a delay (`resend`), or changed.
import { computed, nextTick, ref, useTemplateRef, watch, type Component } from 'vue'
import { codeSchema, fill, format, magicLinkLabels, type MagicLinkLabels } from '../../utils'
import AuthBox from '../auth-box/AuthBox.vue'
import Button from '../button/Button.vue'
import Field from '../field/Field.vue'
import StringInput from '../string-input/StringInput.vue'
import Icon from '../_internal/Icon.vue'
import { useCountdown } from '../_internal/useCountdown'

defineOptions({ name: 'OdMagicLinkBox' })

const props = withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    icon?: string | Component
    level?: 1 | 2 | 3 | 4 | 5 | 6
    loading?: boolean
    error?: string
    notice?: string
    errors?: { email?: string; code?: string }
    // A code in the email, to type instead of opening the link: `true` for 6
    // digits, or its length.
    otp?: boolean | number
    // Seconds before a new email can be sent.
    resendDelay?: number
    labels?: Partial<MagicLinkLabels>
  }>(),
  { title: 'Sign in with a link', level: 1, icon: undefined, otp: false, resendDelay: 30 },
)

const emit = defineEmits<{
  submit: [request: { email: string }]
  verify: [attempt: { email: string; code: string }]
  resend: [request: { email: string }]
}>()

const email = defineModel<string>('email', { default: '' })
// The email is sent.
const sent = defineModel<boolean>('sent', { default: false })
const code = ref('')
const text = computed(() => ({ ...magicLinkLabels, ...props.labels }))
const length = computed(() => (props.otp === true ? 6 : props.otp || 0))
const schema = computed(() => codeSchema(length.value, format(text.value.codeInvalid, { length: length.value })))

const root = useTemplateRef<{ $el: HTMLElement }>('root')
const countdown = useCountdown(() => props.resendDelay)
if (sent.value) countdown.start()

// A new step: the focus follows (the code, the title or the email).
watch(sent, async (now) => {
  code.value = ''
  if (now) countdown.start()
  else countdown.stop()
  await nextTick()
  const el = root.value?.$el
  const target = now ? (length.value ? '.auth-box_code input' : '.auth-box_title') : 'input'
  el?.querySelector<HTMLElement>(target)?.focus()
})

async function submit() {
  if (props.loading) return
  // A value set just before (a password manager filling and submitting in
  // one go) reaches the bound `email` on the next render.
  await nextTick()
  emit('submit', { email: email.value })
}

async function verify() {
  if (props.loading) return
  // A value set just before (a password manager filling and submitting in
  // one go) reaches the bound `email` on the next render.
  await nextTick()
  emit('verify', { email: email.value, code: code.value })
}

async function resend() {
  if (props.loading || countdown.remaining.value > 0) return
  countdown.start()
  code.value = ''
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
    <form v-if="length" class="form auth-box_form" :aria-busy="loading || undefined" @submit.prevent="verify">
      <Field :label="text.code" :hint="format(text.codeHint, { length })" :error="errors?.code">
        <StringInput
          v-model="code"
          class="auth-box_code"
          inputmode="numeric"
          autocomplete="one-time-code"
          :maxlength="length"
          :schema="schema"
          required
          :readonly="loading"
        />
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
        <template #default>{{ loading ? text.verifying : text.verify }}</template>
      </Button>
    </form>
    <div class="auth-box_actions">
      <Button
        soft
        main
        :aria-disabled="loading || countdown.remaining.value > 0 || undefined"
        :aria-busy="(loading && !length) || undefined"
        @click="resend"
      >
        <template v-if="loading && !length" #left><Icon name="spinner" /></template>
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
      <Field :label="text.email" :error="errors?.email">
        <StringInput v-model="email" type="email" autocomplete="email" required :readonly="loading" />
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
