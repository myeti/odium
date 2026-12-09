<script lang="ts">
export const meta = {
  title: 'Email already taken',
  description:
    'What the server refuses goes under its field (errors): an email already in use, a password too easy to guess. Offer the way out in the footer.',
  bare: true,
}
</script>

<script setup lang="ts">
import { RegisterBox } from '@odium-ui/vue'
</script>

<template>
  <RegisterBox
    :level="4"
    password
    email="ada@odium.dev"
    :errors="{
      email: 'An account already exists with this email.',
      password: 'This password is too easy to guess.',
    }"
  >
    <template #footer>It’s you? <RouterLink to="/sign-in">Sign in</RouterLink></template>
  </RegisterBox>
</template>
