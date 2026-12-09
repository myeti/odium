<script setup lang="ts">
// The showcase's real source, collapsed under it: a CodeBlock whose rendering
// is replaced by the highlighted HTML (copy still copies the raw source).
import { computed } from 'vue'
import { CodeBlock, Disclosure } from '@odium-ui/vue'
import { highlight } from './highlight'

const props = defineProps<{ source: string; path: string }>()

const code = computed(() => props.source.trim())
const html = computed(() => highlight(code.value))
</script>

<template>
  <Disclosure title="Code" :subtitle="path">
    <CodeBlock :code="code" language="vue">
      <!-- eslint-disable-next-line vue/no-v-html -- escaped by highlight() -->
      <span v-html="html" />
    </CodeBlock>
  </Disclosure>
</template>
