<script lang="ts">
export const meta = {
  title: 'A field’s error',
  description:
    'A message about one field goes under it (errors), like the browser’s own validation messages: an email the server refuses, an account that needs a single sign-on.',
  bare: true,
}
</script>

<script setup lang="ts">
import { LoginBox } from '@odium-ui/vue'
</script>

<template>
  <LoginBox :level="4" email="ada@acme.corp" :errors="{ email: 'Acme accounts sign in with single sign-on.' }" />
</template>
