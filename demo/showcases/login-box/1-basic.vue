<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'An email and a password, validated by the browser on submit. The box only emits submit: the app checks the credentials and drives the states below. On a dedicated page, its title is the h1; here, under the example’s heading, it’s an h4 (level).',
  bare: true,
}
</script>

<script setup lang="ts">
import { LoginBox, useToast } from '@odium-ui/vue'

const toast = useToast()
</script>

<template>
  <LoginBox :level="4" @submit="({ email }) => toast(`Signing in as ${email}`)" />
</template>
