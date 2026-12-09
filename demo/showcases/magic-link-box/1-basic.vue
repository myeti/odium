<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'No password: an email, then a link that signs in. The box emits submit; once the app has sent the email, it sets sent (try it: this example does). The other steps work as RegisterBox’s.',
  bare: true,
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { MagicLinkBox } from '@odium-ui/vue'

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
  <MagicLinkBox v-model:sent="sent" :level="4" :loading="loading" @submit="submit">
    <template #footer>Prefer a password? <RouterLink to="/sign-in">Sign in with it</RouterLink></template>
  </MagicLinkBox>
</template>
