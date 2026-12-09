<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'A block of code with a copy button, floating in the corner when there is no header. Copying is announced to screen readers.',
}
</script>

<script setup lang="ts">
import { CodeBlock } from '@odium-ui/vue'
</script>

<template>
  <CodeBlock code="npm install @odium-ui/vue" />
</template>
