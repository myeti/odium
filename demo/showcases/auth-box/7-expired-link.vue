<script lang="ts">
export const meta = {
  title: 'A step that ends',
  description: 'No form at all: a message and the way forward — an expired link, an invitation already used.',
  bare: true,
}
</script>

<script setup lang="ts">
import { AuthBox, Button } from '@odium-ui/vue'
</script>

<template>
  <AuthBox
    :level="4"
    title="This link has expired"
    subtitle="Sign-in links work once, for 15 minutes. Ask for a new one: it only takes a second."
  >
    <Button main plain to="/magic-link">Send me a new link</Button>
  </AuthBox>
</template>
