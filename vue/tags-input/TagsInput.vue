<script setup lang="ts">
import { computed, ref } from 'vue'
import Icon from '../_internal/Icon.vue'
import InputBox from '../_internal/InputBox.vue'
import { useControl, type ControlProps } from '../_internal/useControl'

defineOptions({ name: 'OdTagsInput', inheritAttrs: false })

const props = withDefaults(
  defineProps<
    ControlProps & {
      // Submitted as one hidden input per tag.
      name?: string
      // Keys adding the draft as a tag.
      separators?: string[]
      removeLabel?: string
    }
  >(),
  { separators: () => ['Enter', ','], removeLabel: 'Remove' },
)

const value = defineModel<string[]>({ default: () => [] })
const draft = ref('')

const { el, box, valid, invalid, boxAttrs, controlAttrs } = useControl(props, value, {
  customRequired: true,
  suggest: { query: draft, pick: addTag, exclude: value },
})

// Adds the trimmed, non-empty, not yet present texts, and empties the draft.
function addTags(texts: string[]) {
  const next = [...value.value]
  for (const text of texts) {
    const tag = text.trim()
    if (tag && !next.includes(tag)) next.push(tag)
  }
  draft.value = ''
  if (next.length !== value.value.length) value.value = next
}

function addTag(text: string) {
  addTags([text])
}

function removeTag(index: number) {
  value.value = value.value.filter((_, i) => i !== index)
  // The remove button disappears: keep the focus in the control.
  el.value?.focus()
}

function onKeydown(event: KeyboardEvent) {
  // Suggestions first: Enter on an active option picks it (and is prevented).
  const theirs = controlAttrs.value.onKeydown as ((event: KeyboardEvent) => void) | undefined
  theirs?.(event)
  if (event.defaultPrevented || event.isComposing) return
  if (props.separators.includes(event.key)) {
    // Enter on an empty draft still submits the form.
    if (event.key === 'Enter' && !draft.value.trim()) return
    event.preventDefault()
    addTag(draft.value)
  } else if (event.key === 'Backspace' && !draft.value && value.value.length) {
    value.value = value.value.slice(0, -1)
  }
}

// Pasted text containing separators adds several tags.
function onPaste(event: ClipboardEvent) {
  const chars = props.separators.filter((s) => s.length === 1)
  if (props.separators.includes('Enter')) chars.push('\n')
  let parts = [draft.value + (event.clipboardData?.getData('text') ?? '')]
  for (const char of chars) parts = parts.flatMap((part) => part.split(char))
  if (parts.length < 2) return
  event.preventDefault()
  addTags(parts)
}

const inputAttrs = computed(() => ({ ...controlAttrs.value, onKeydown }))
</script>

<template>
  <InputBox
    ref="box"
    class="tags-input"
    :icon="icon"
    :valid="valid"
    :invalid="invalid"
    :disabled="disabled"
    v-bind="boxAttrs"
  >
    <template v-if="$slots.left" #left><slot name="left" /></template>
    <span v-for="(tag, i) in value" :key="tag" class="tags-input_tag">
      <span class="tags-input_text">{{ tag }}</span>
      <button
        class="tags-input_remove"
        type="button"
        :aria-label="`${removeLabel} ${tag}`"
        :disabled="disabled"
        @click="removeTag(i)"
      >
        <Icon name="close" />
      </button>
    </span>
    <slot name="main" v-bind="inputAttrs">
      <input
        ref="el"
        v-model="draft"
        class="input_control tags-input_control"
        type="text"
        v-bind="inputAttrs"
        @paste="onPaste"
        @blur="addTag(draft)"
      />
    </slot>
    <template v-if="name">
      <input v-for="tag in value" :key="tag" type="hidden" :name="name" :value="tag" :disabled="disabled" />
    </template>
    <template v-if="$slots.right" #right><slot name="right" /></template>
  </InputBox>
</template>
