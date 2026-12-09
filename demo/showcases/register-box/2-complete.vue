<script lang="ts">
export const meta = {
  title: 'Name, password and consent',
  description:
    'Ask for more with name and password (its minimum length in the hint and checked by the browser: password-min-length). The terms slot adds a required consent checkbox, its label your words and links.',
  bare: true,
}
</script>

<script setup lang="ts">
import { KeyRound } from '@lucide/vue'
import { Button, RegisterBox, useToast } from '@odium-ui/vue'

const toast = useToast()
</script>

<template>
  <RegisterBox
    :level="4"
    subtitle="Start with a free workspace, no card needed."
    name
    password
    :password-min-length="10"
    @submit="({ name }) => toast(`Creating ${name}’s account`)"
  >
    <template #terms
      >I agree to the <a href="#/sign-up">terms</a> and the <a href="#/sign-up">privacy policy</a>.</template
    >
    <template #providers>
      <Button soft :icon-left="KeyRound">Sign up with single sign-on</Button>
    </template>
    <template #footer>Already have an account? <RouterLink to="/sign-in">Sign in</RouterLink></template>
  </RegisterBox>
</template>
