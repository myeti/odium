<script lang="ts">
export const meta = {
  title: 'Before the app',
  description:
    'The auth layout: what comes before the dashboard — signing in, signing up — alone in the middle of the screen, without the MainMenu; the footer at the bottom. Try the demo’s pages: they simulate a server, with every answer it can give.',
}
</script>

<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { Button, CodeBlock } from '@odium-ui/vue'

const code = `<Page layout="auth">
  <AuthBox title="Sign in">
    <form class="form" @submit.prevent="signIn">…</form>
  </AuthBox>
  <template #footer>© 2026 Acme · Privacy · Terms</template>
</Page>`
</script>

<template>
  <div class="stack">
    <CodeBlock :code="code" language="vue" />
    <div class="stack row">
      <Button small soft to="/sign-in" :icon-right="ArrowRight">Sign in</Button>
      <Button small soft to="/sign-up" :icon-right="ArrowRight">Sign up</Button>
      <Button small soft to="/magic-link" :icon-right="ArrowRight">Magic link</Button>
    </div>
  </div>
</template>
