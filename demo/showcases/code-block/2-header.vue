<script lang="ts">
export const meta = {
  title: 'Title and language',
  description: 'A title (a file name or a caption) and a language add a header, which holds the copy button.',
}
</script>

<script setup lang="ts">
import { CodeBlock } from '@odium-ui/vue'

const scss = `@use '@odium-ui/sass' with (
  $brand: #0f9d6e,
  $default-theme: auto,
);`
</script>

<template>
  <CodeBlock :code="scss" title="styles/app.scss" language="scss" />
</template>
