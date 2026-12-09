<script lang="ts">
export const meta = {
  title: 'Copy button',
  description:
    'copy-label and copied-label translate the button and its announcement. Without copy, there is no button: for output and logs that nobody needs to copy.',
}
</script>

<script setup lang="ts">
import { CodeBlock } from '@odium-ui/vue'

const log = `12:04:31  export started (1,204 rows)
12:04:33  export done in 2.1s`
</script>

<template>
  <CodeBlock code="npm install @odium-ui/vue" title="Installer" copy-label="Copier" copied-label="Copié" />
  <CodeBlock :code="log" title="export.log" :copy="false" />
</template>
