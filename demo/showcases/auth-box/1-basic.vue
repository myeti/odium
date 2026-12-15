<script lang="ts">
export const meta = {
  title: 'The frame',
  description:
    'Brand, title, subtitle: the rest is yours. On a dedicated page (an auth Page), the title is the h1; here, under the example’s heading, an h4 (level).',
  bare: true,
}
</script>

<script setup lang="ts">
import { AuthBox, Brand } from '@odium-ui/vue'
</script>

<template>
  <AuthBox :level="4" title="Welcome" subtitle="Sign in to continue to mission control.">
    <template #brand>
      <Brand title="Odium UI" subtitle="Dashboard UI library" logo="./favicon.svg" />
    </template>
  </AuthBox>
</template>
