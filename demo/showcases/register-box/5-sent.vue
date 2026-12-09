<script lang="ts">
export const meta = {
  title: 'Check your inbox',
  description:
    'Once sent: where the email went, a way to send it again — after resend-delay seconds (30 by default), counted down — and one to change the address, back to the form with the email kept. The focus moves to the title, so the new step is announced.',
  bare: true,
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { RegisterBox } from '@odium-ui/vue'

const sent = ref(true)
const notice = ref<string>()
</script>

<template>
  <RegisterBox
    v-model:sent="sent"
    :level="4"
    email="ada@odium.dev"
    :resend-delay="10"
    :notice="notice"
    @resend="notice = 'We sent you a new confirmation email.'"
  >
    <template #footer>Confirmed? <RouterLink to="/sign-in">Sign in</RouterLink></template>
  </RegisterBox>
</template>
