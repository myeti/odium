<script setup lang="ts">
import { computed, watch } from 'vue'
import { setFiles } from '../../utils'
import Icon from '../_internal/Icon.vue'
import InputBox from '../_internal/InputBox.vue'
import { useControl, type ControlProps } from '../_internal/useControl'

defineOptions({ name: 'OdFileInput', inheritAttrs: false })

const props = withDefaults(
  defineProps<
    ControlProps & {
      accept?: string
      multiple?: boolean
      placeholder?: string
      buttonLabel?: string
      clearLabel?: string
    }
  >(),
  { placeholder: 'No file selected', buttonLabel: 'Browse…', clearLabel: 'Clear' },
)

const value = defineModel<File[]>({ default: () => [] })

const { id, el, box, valid, invalid, boxAttrs, controlAttrs } = useControl(props, value)

const names = computed(() => value.value.map((file) => file.name).join(', '))

// Keeps the native input (what the form submits) in sync with a value set
// from outside, e.g. a reset to [].
watch(
  [value, el],
  ([files, input]) => {
    const list = (input as HTMLInputElement | null)?.files
    if (!input || !list) return
    if (list.length !== files.length || files.some((file, i) => list[i] !== file))
      setFiles(input as HTMLInputElement, files)
  },
  { flush: 'post' },
)

function onChange(event: Event) {
  value.value = Array.from((event.target as HTMLInputElement).files ?? [])
}

function clear() {
  const input = el.value as HTMLInputElement | null
  if (input) setFiles(input, [])
  value.value = []
  // The clear button disappears: keep the focus in the control.
  input?.focus()
}
</script>

<template>
  <InputBox
    ref="box"
    class="file-input"
    :icon="icon"
    :valid="valid"
    :invalid="invalid"
    :disabled="disabled"
    v-bind="boxAttrs"
  >
    <template v-if="$slots.left" #left><slot name="left" /></template>
    <slot name="main" v-bind="controlAttrs">
      <input
        ref="el"
        class="file-input_control"
        type="file"
        :accept="accept"
        :multiple="multiple"
        v-bind="controlAttrs"
        @change="onChange"
      />
      <label class="file-input_trigger" :for="id">
        <span class="file-input_button">{{ buttonLabel }}</span>
        <span class="file-input_names" :class="{ empty: !value.length }">{{ names || placeholder }}</span>
      </label>
    </slot>
    <template v-if="value.length && !disabled" #extra>
      <button class="input_button" type="button" :aria-label="clearLabel" @click="clear">
        <Icon name="close" />
      </button>
    </template>
    <template v-if="$slots.right" #right><slot name="right" /></template>
  </InputBox>
</template>
