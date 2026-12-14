<script setup lang="ts">
// The code from `code` (also what is copied); the default slot can replace
// its rendering, e.g. with highlighted HTML.
import { computed, onUnmounted, ref } from 'vue'
import Button from '../button/Button.vue'
import Icon from '../_internal/Icon.vue'

defineOptions({ name: 'OdCodeBlock' })

const props = withDefaults(
  defineProps<{
    code?: string
    // Header: a file name or a caption, and the language.
    title?: string
    language?: string
    // A copy button (needs `code`).
    copy?: boolean
    lineNumbers?: boolean
    copyLabel?: string
    copiedLabel?: string
  }>(),
  { code: '', copy: true, copyLabel: 'Copy', copiedLabel: 'Copied' },
)

const lines = computed(() => props.code.replace(/\n$/, '').split('\n'))
const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function onCopy() {
  if (!navigator.clipboard?.writeText) return
  try {
    await navigator.clipboard.writeText(props.code)
  } catch {
    return
  }
  copied.value = true
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = false), 2000)
}
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <figure class="code-block" :class="{ lines: lineNumbers }">
    <figcaption v-if="title || language" class="code-block_header">
      <span class="code-block_title">{{ title }}</span>
      <span v-if="language" class="code-block_language">{{ language }}</span>
      <Button v-if="copy && code" class="code-block_copy" small soft @click="onCopy">
        <template #left><Icon :name="copied ? 'check' : 'copy'" /></template>{{ copied ? copiedLabel : copyLabel }}
      </Button>
    </figcaption>
    <Button v-else-if="copy && code" class="code-block_copy" small soft @click="onCopy">
      <template #left><Icon :name="copied ? 'check' : 'copy'" /></template>{{ copied ? copiedLabel : copyLabel }}
    </Button>
    <pre
      class="code-block_pre"
    ><code><slot><template v-if="lineNumbers"><span v-for="(line, i) in lines" :key="i" class="code-block_line">{{ line || ' ' }}</span></template><template v-else>{{ code }}</template></slot></code></pre>
    <span class="code-block_status" role="status">{{ copied ? copiedLabel : '' }}</span>
  </figure>
</template>
