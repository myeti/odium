<script lang="ts">
export const meta = {
  title: 'Locked account',
  description: 'Any other failure is an error too: a locked account, an expired session, the server unreachable.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Mail } from '@lucide/vue'
import { Button, LoginBox } from '@odium-ui/vue'
</script>

<template>
  <LoginBox :level="4" email="ada@odium.dev" error="Too many failed attempts: your account is locked for 15 minutes.">
    <template #providers>
      <Button soft :icon-left="Mail" to="/magic-link">Sign in with a link instead</Button>
    </template>
  </LoginBox>
</template>
