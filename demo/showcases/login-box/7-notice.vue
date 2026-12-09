<script lang="ts">
export const meta = {
  title: 'A message first',
  description:
    'Something to read before signing in goes in notice: a status, not an alert — the session expired, the password was changed, the email is now confirmed.',
  bare: true,
}
</script>

<script setup lang="ts">
import { LoginBox } from '@odium-ui/vue'
</script>

<template>
  <LoginBox :level="4" email="ada@odium.dev" notice="Your email is confirmed. Sign in to get started." />
</template>
