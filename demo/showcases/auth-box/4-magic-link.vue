<script lang="ts">
export const meta = {
  title: 'Magic link, with a code',
  description:
    'No password: an email, then “Check your inbox” — the link signs in, or the code it carries (for another device). Moving the focus to the new step’s title announces it. Try it: 123456 is the right code.',
  bare: true,
}
</script>

<script setup lang="ts">
import { nextTick, ref, useTemplateRef } from 'vue'
import { AuthBox, Button, Field, StringInput } from '@odium-ui/vue'

const email = ref('')
const code = ref('')
const sent = ref(false)
const codeError = ref<string>()
const box = useTemplateRef<{ $el: HTMLElement }>('box')

// The new step's title takes the focus: screen readers announce it.
async function send() {
  sent.value = true
  await nextTick()
  box.value?.$el.querySelector<HTMLElement>('.auth-box_title')?.focus()
}

function verify() {
  codeError.value = code.value === '123456' ? undefined : 'This code is incorrect.'
}
</script>

<template>
  <AuthBox
    v-if="!sent"
    :level="4"
    title="Sign in with a link"
    subtitle="No password: we email you a link that signs you in."
  >
    <form class="form" @submit.prevent="send">
      <Field label="Email">
        <StringInput v-model="email" type="email" autocomplete="email" required />
      </Field>
      <Button type="submit" main plain>Send me a sign-in link</Button>
    </form>
  </AuthBox>
  <AuthBox v-else ref="box" :level="4" title="Check your inbox">
    <template #subtitle>
      We sent a sign-in link to <strong>{{ email }}</strong>.
    </template>
    <form class="form" @submit.prevent="verify">
      <Field label="Or enter the code from the email" hint="6 digits" :error="codeError">
        <StringInput
          v-model="code"
          inputmode="numeric"
          autocomplete="one-time-code"
          maxlength="6"
          pattern="[0-9]{6}"
          required
        />
      </Field>
      <Button type="submit" main plain>Verify</Button>
    </form>
    <hr class="divider" />
    <Button @click="sent = false">Use another email</Button>
  </AuthBox>
</template>
