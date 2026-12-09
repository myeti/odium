<script setup lang="ts">
// Sign in with an email and a password. The box validates the fields and
// emits `submit`; the app checks the credentials and drives the result:
// `loading` while it waits, `error` when they're wrong (or the account is
// locked…), `errors` for a field, `notice` for a message to read first.
import { computed, nextTick, ref, type Component } from 'vue'
import { loginLabels, type LoginLabels } from '../../utils'
import AuthBox from '../auth-box/AuthBox.vue'
import Button from '../button/Button.vue'
import CheckboxInput from '../checkbox-input/CheckboxInput.vue'
import Field from '../field/Field.vue'
import SecretInput from '../secret-input/SecretInput.vue'
import StringInput from '../string-input/StringInput.vue'
import Icon from '../_internal/Icon.vue'
import Link from '../_internal/Link.vue'

defineOptions({ name: 'OdLoginBox' })

const props = withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    icon?: string | Component
    level?: 1 | 2 | 3 | 4 | 5 | 6
    // Waiting for the app: the fields are read-only, the button spins.
    loading?: boolean
    error?: string
    notice?: string
    // A message under a field (an unknown email…).
    errors?: { email?: string; password?: string }
    // A "Remember me" checkbox.
    remember?: boolean
    // Route of the "Forgot password?" link.
    forgotTo?: string | object
    labels?: Partial<LoginLabels>
  }>(),
  { title: 'Sign in', level: 1, icon: undefined, forgotTo: undefined },
)

const emit = defineEmits<{ submit: [credentials: { email: string; password: string; remember: boolean }] }>()

const email = defineModel<string>('email', { default: '' })
const password = ref('')
const remembered = ref(false)
const text = computed(() => ({ ...loginLabels, ...props.labels }))

async function submit() {
  if (props.loading) return
  // A value set just before (a password manager filling and submitting in
  // one go) reaches the bound `email` on the next render.
  await nextTick()
  emit('submit', { email: email.value, password: password.value, remember: remembered.value })
}
</script>

<template>
  <AuthBox :title="title" :subtitle="subtitle" :icon="icon" :level="level" :error="error" :notice="notice">
    <template v-if="$slots.brand" #brand><slot name="brand" /></template>
    <form class="form auth-box_form" :aria-busy="loading || undefined" @submit.prevent="submit">
      <Field :label="text.email" :error="errors?.email">
        <StringInput v-model="email" type="email" autocomplete="username" required :readonly="loading" />
      </Field>
      <Field :label="text.password" :error="errors?.password">
        <SecretInput
          v-model="password"
          autocomplete="current-password"
          required
          :reveal-label="text.reveal"
          :readonly="loading"
        />
      </Field>
      <div v-if="remember || forgotTo" class="auth-box_options">
        <CheckboxInput v-if="remember" v-model="remembered" :label="text.remember" :disabled="loading" />
        <Link v-if="forgotTo" :to="forgotTo" class="auth-box_link">{{ text.forgot }}</Link>
      </div>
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
