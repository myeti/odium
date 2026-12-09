<script lang="ts">
export const meta = {
  title: 'With a one-time code',
  description:
    'otp: the email also carries a code, to type instead — on another device, or when the link won’t open. 6 digits, or the length given (otp="8"); the field fills from the email on phones (one-time-code). The box emits verify; try 123456.',
  bare: true,
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { MagicLinkBox, useToast } from '@odium-ui/vue'

const toast = useToast()
const sent = ref(true)
const loading = ref(false)
const errors = ref<{ code?: string }>({})

function verify({ code }: { code: string }) {
  loading.value = true
  errors.value = {}
  setTimeout(() => {
    loading.value = false
    if (code === '123456') toast.success('Signed in')
    else errors.value = { code: 'This code is incorrect. Check the latest email we sent you.' }
  }, 700)
}
</script>

<template>
  <MagicLinkBox
    v-model:sent="sent"
    :level="4"
    email="ada@odium.dev"
    otp
    :loading="loading"
    :errors="errors"
    @verify="verify"
  />
</template>
