<script lang="ts">
export const meta = {
  title: 'Email only',
  description:
    'The shortest sign-up: an email, confirmed by a link that sets everything else up. The box emits submit; once the app has sent the confirmation email, it sets sent (try it: this example does).',
  bare: true,
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { RegisterBox } from '@odium-ui/vue'

const loading = ref(false)
const sent = ref(false)

function submit() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    sent.value = true
  }, 800)
}
</script>

<template>
  <RegisterBox v-model:sent="sent" :level="4" :loading="loading" @submit="submit" />
</template>
