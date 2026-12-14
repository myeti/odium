<script setup lang="ts">
// A conversation window: a header, a log of messages that follows the
// newest one (unless the reader scrolled up), the composer. Embedded in its
// container, or floating (`pip`) at the corner of the screen. Messages are
// bubbles, or a `feed` for conversations between many (Slack, Teams).
import { computed, onMounted, onUnmounted, provide, useTemplateRef } from 'vue'
import { followBottom } from '../../utils'
import { chatKey } from './context'

defineOptions({ name: 'OdChat' })

const props = withDefaults(
  defineProps<{
    title: string
    subtitle?: string
    // Floats at the inline-end bottom corner, above the page.
    pip?: boolean
    // Embedded: its height, any CSS length (default: its container's).
    height?: string
    // Takes the remaining height of a column (a screen Page, a filled Panel).
    fill?: boolean
    // Messages as a feed: all on the start side, each with its author and
    // avatar, no bubbles — for conversations between many (Slack, Teams).
    feed?: boolean
    // Accessible name of the log of messages.
    label?: string
  }>(),
  { label: 'Messages' },
)

provide(chatKey, { feed: computed(() => props.feed) })

const log = useTemplateRef<HTMLElement>('log')
let release: (() => void) | undefined
onMounted(() => (release = log.value ? followBottom(log.value) : undefined))
onUnmounted(() => release?.())
</script>

<template>
  <section
    class="chat"
    :class="{ pip, fill, feed }"
    :style="height ? { '--od-chat-height': height } : undefined"
    :aria-label="title"
  >
    <header class="chat_header">
      <slot name="left" />
      <div class="chat_heading">
        <h2 class="chat_title">{{ title }}</h2>
        <p v-if="subtitle" class="chat_subtitle">{{ subtitle }}</p>
      </div>
      <div v-if="$slots.actions" class="chat_actions">
        <slot name="actions" />
      </div>
    </header>
    <!-- A log: new messages are announced politely; focusable to scroll. -->
    <div ref="log" class="chat_messages" role="log" :aria-label="label" tabindex="0">
      <slot />
    </div>
    <div v-if="$slots.composer" class="chat_composer">
      <slot name="composer" />
    </div>
  </section>
</template>
