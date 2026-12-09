<script lang="ts">
export const meta = {
  title: 'Signing in',
  description:
    'While the app waits for its server (loading): the fields are read-only, the button spins and ignores clicks — without losing the focus, as a disabled button would.',
  bare: true,
}
</script>

<script setup lang="ts">
import { LoginBox } from '@odium-ui/vue'
</script>

<template>
  <LoginBox :level="4" email="ada@odium.dev" loading />
</template>
