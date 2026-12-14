<script lang="ts">
export const meta = {
  title: 'With a text',
  description:
    'The text between two rules, as a small uppercase label: “or” between two ways in, a date in a feed. On any element with text — a <p>, so it’s read.',
}
</script>

<script setup lang="ts">
import { KeyRound, Mail } from '@lucide/vue'
import { Button } from '@odium-ui/vue'
</script>

<template>
  <div class="stack">
    <Button main plain :icon-left="Mail">Continue with email</Button>
    <p class="divider">or</p>
    <Button soft :icon-left="KeyRound">Continue with single sign-on</Button>
  </div>
</template>
