<script setup lang="ts">
// The bar under a Chat: a text field growing with its content, your tools
// (attach…), the send button. Enter sends, Shift+Enter is a new line; the
// text is trimmed, sent with `send`, then cleared.
import { useTemplateRef, watch } from 'vue'
import { autosize, isSendKey } from '../../utils'
import Icon from '../_internal/Icon.vue'

defineOptions({ name: 'OdChatComposer' })

const props = withDefaults(
  defineProps<{
    placeholder?: string
    // Accessible name of the field.
    label?: string
    sendLabel?: string
    disabled?: boolean
  }>(),
  { placeholder: 'Write a message…', label: 'Message', sendLabel: 'Send' },
)

const emit = defineEmits<{ send: [text: string] }>()

const text = defineModel<string>({ default: '' })
const input = useTemplateRef<HTMLTextAreaElement>('input')

watch([text, input], () => input.value && autosize(input.value), { flush: 'post', immediate: true })

defineExpose({ focus: () => input.value?.focus() })

function send() {
  const value = text.value.trim()
  if (!value || props.disabled) return
  emit('send', value)
  text.value = ''
  input.value?.focus()
}

function onKeydown(event: KeyboardEvent) {
  if (!isSendKey(event)) return
  event.preventDefault()
  send()
}
</script>

<template>
  <form class="chat-composer" :class="{ disabled }" @submit.prevent="send">
    <div v-if="$slots.tools" class="chat-composer_tools">
      <slot name="tools" />
    </div>
    <textarea
      ref="input"
      v-model="text"
      class="chat-composer_input"
      rows="1"
      :placeholder="placeholder"
      :aria-label="label"
      :disabled="disabled"
      @keydown="onKeydown"
    />
    <button
      class="button main plain small chat-composer_send"
      type="submit"
      :aria-label="sendLabel"
      :disabled="disabled || !text.trim() || undefined"
    >
      <span class="button_icon"><Icon name="send" /></span>
    </button>
  </form>
</template>
