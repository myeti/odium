<script lang="ts">
export const meta = {
  title: 'Wrong credentials',
  description:
    'What went wrong goes in error: an alert, announced at once. Say “wrong email or password”, not which one — it would tell who has an account. The fields no longer look valid.',
  bare: true,
}
</script>

<script setup lang="ts">
import { LoginBox } from '@odium-ui/vue'
</script>

<template>
  <LoginBox
    :level="4"
    email="ada@odium.dev"
    error="Wrong email or password. 4 attempts left before your account is locked."
    forgot-to="/magic-link"
  />
</template>
