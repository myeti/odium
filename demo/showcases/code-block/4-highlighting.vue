<script lang="ts">
export const meta = {
  title: 'Highlighting',
  description:
    'Odium UI ships no highlighter. Your own tool renders into the default slot, with the code-block_token classes for AA colors in both themes; code stays what is copied.',
}
</script>

<script setup lang="ts">
import { CodeBlock } from '@odium-ui/vue'
// The demo's tiny highlighter: HTML with .code-block_token spans.
import { highlight } from '../../highlight'

const code = `// Retry a failed export, three times at most.
import { exportReport } from './api'

export async function retry(id: string, retries = 3) {
  for (let i = 0; i < retries; i++) {
    if (await exportReport(id)) return true
  }
  return false
}`
const html = highlight(code)
</script>

<template>
  <CodeBlock :code="code" title="retry.ts" language="ts">
    <!-- eslint-disable-next-line vue/no-v-html -- escaped by highlight() -->
    <span v-html="html" />
  </CodeBlock>
  <!-- demo -->
  <p class="text muted small">
    Token kinds: <code>comment</code>, <code>string</code>, <code>keyword</code>, <code>element</code>,
    <code>attr</code>, <code>number</code>.
  </p>
  <!-- /demo -->
</template>
