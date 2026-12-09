<script lang="ts">
export const meta = {
  title: 'Other secrets',
  description:
    'For an API key or a token: reveal-label names the reveal button for what it shows, and the left slot holds a custom prefix.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, SecretInput } from '@odium-ui/vue'
import { KeyRound } from '@lucide/vue'

const apiKey = ref('sk_test_3f9a8c1d2e7b')
</script>

<template>
  <Field label="API key">
    <SecretInput v-model="apiKey" name="api-key" autocomplete="off" reveal-label="Show key">
      <template #left><KeyRound :size="16" /></template>
    </SecretInput>
  </Field>
</template>
