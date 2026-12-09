<script lang="ts">
export const meta = {
  title: 'Brand, options and other ways in',
  description:
    'The brand on top, a subtitle, “Remember me” (remember) and “Forgot password?” (forgot-to), single sign-on after an “or” (providers slot), and the way to sign up in the footer.',
  bare: true,
}
</script>

<script setup lang="ts">
import { KeyRound, Mail } from '@lucide/vue'
import { Brand, Button, LoginBox, useToast } from '@odium-ui/vue'
import Logo from '../../Logo.vue'

const toast = useToast()
</script>

<template>
  <LoginBox
    :level="4"
    subtitle="Welcome back to mission control."
    remember
    forgot-to="/magic-link"
    @submit="({ remember }) => toast(remember ? 'Signing in, remembered' : 'Signing in')"
  >
    <template #brand>
      <Brand title="Odium" subtitle="Dashboard UI library">
        <template #logo><Logo /></template>
      </Brand>
    </template>
    <template #providers>
      <Button soft :icon-left="KeyRound">Continue with single sign-on</Button>
      <Button soft :icon-left="Mail" to="/magic-link">Email me a sign-in link</Button>
    </template>
    <template #footer>No account yet? <RouterLink to="/sign-up">Create one</RouterLink></template>
  </LoginBox>
</template>
