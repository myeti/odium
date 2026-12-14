<script setup lang="ts">
// An example's code, collapsed under it: Vue, React (when the example has a
// React twin) and HTML / CSS — the markup the example renders, read when its
// tab opens. Each a CodeBlock whose rendering is replaced by the highlighted
// HTML (copy still copies the raw code).
import { computed, ref, watch } from 'vue'
import { CodeBlock, Disclosure, Tab, Tabs } from '@odium-ui/vue'
import { highlight } from './highlight'
import { markup } from './markup'

const props = defineProps<{
  source: string
  react?: string
  path: string
  // The rendered example, for its HTML.
  preview: () => Element | null | undefined
}>()

const tab = ref('vue')
const vue = computed(() => props.source.trim())
const html = ref('')
// Read when shown: the HTML of the example as it is now.
watch(tab, (name) => name === 'html' && (html.value = markup(props.preview())))
// The file behind the open tab.
const file = computed(() =>
  tab.value === 'react'
    ? props.path.replace(/\.vue$/, '.tsx')
    : tab.value === 'html'
      ? 'Rendered by the example'
      : props.path,
)
</script>

<template>
  <Disclosure title="Code" :subtitle="file">
    <Tabs v-model="tab" label="Code" pills>
      <Tab name="vue" title="Vue">
        <CodeBlock :code="vue" language="vue">
          <!-- eslint-disable-next-line vue/no-v-html -- escaped by highlight() -->
          <span v-html="highlight(vue)" />
        </CodeBlock>
      </Tab>
      <Tab v-if="react" name="react" title="React">
        <CodeBlock :code="react" language="tsx">
          <!-- eslint-disable-next-line vue/no-v-html -- escaped by highlight() -->
          <span v-html="highlight(react)" />
        </CodeBlock>
      </Tab>
      <Tab name="html" title="HTML / CSS">
        <div class="stack small">
          <CodeBlock :code="html" language="html">
            <!-- eslint-disable-next-line vue/no-v-html -- escaped by highlight() -->
            <span v-html="highlight(html)" />
          </CodeBlock>
          <p class="text muted small">
            The markup this example renders — the same with Vue and React. With the styles alone, it looks the same; the
            behavior (keyboard, popups, validation) is yours to add.
          </p>
        </div>
      </Tab>
    </Tabs>
  </Disclosure>
</template>
