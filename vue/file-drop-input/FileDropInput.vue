<script setup lang="ts">
import { ref, watch } from 'vue'
import { acceptsFile, formatSize, sameFile, setFiles } from '../../utils'
import Icon from '../_internal/Icon.vue'
import InputBox from '../_internal/InputBox.vue'
import { useControl, type ControlProps } from '../_internal/useControl'

defineOptions({ name: 'OdFileDropInput', inheritAttrs: false })

const props = withDefaults(
  defineProps<
    ControlProps & {
      accept?: string
      multiple?: boolean
      dropLabel?: string
      browseLabel?: string
      removeLabel?: string
    }
  >(),
  { dropLabel: 'Drop files here or', browseLabel: 'browse', removeLabel: 'Remove' },
)

const value = defineModel<File[]>({ default: () => [] })

const { id, el, box, valid, invalid, boxAttrs, controlAttrs } = useControl(props, value)

const dragover = ref(false)
// dragenter / dragleave also fire when crossing the zone's children.
let depth = 0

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

function update(files: File[]) {
  const input = el.value as HTMLInputElement | null
  if (input) setFiles(input, files)
  value.value = files
}

function onChange(event: Event) {
  value.value = Array.from((event.target as HTMLInputElement).files ?? [])
}

function onDragenter() {
  depth++
  if (!props.disabled) dragover.value = true
}

function onDragleave() {
  if (--depth <= 0) {
    depth = 0
    dragover.value = false
  }
}

function onDrop(event: DragEvent) {
  depth = 0
  dragover.value = false
  if (props.disabled) return
  const dropped = Array.from(event.dataTransfer?.files ?? []).filter((file) => acceptsFile(file, props.accept))
  if (!dropped.length) return
  update(
    props.multiple
      ? [...value.value, ...dropped.filter((file) => !value.value.some((f) => sameFile(f, file)))]
      : dropped.slice(0, 1),
  )
}

function remove(index: number) {
  update(value.value.filter((_, i) => i !== index))
  // The remove button disappears: keep the focus in the control.
  el.value?.focus()
}
</script>

<template>
  <InputBox
    ref="box"
    class="file-drop-input"
    bare
    :icon="icon"
    :valid="valid"
    :invalid="invalid"
    :disabled="disabled"
    v-bind="boxAttrs"
  >
    <template v-if="$slots.left" #left><slot name="left" /></template>
    <slot name="main" v-bind="controlAttrs">
      <label
        class="file-drop-input_zone"
        :class="{ dragover }"
        :for="id"
        @dragenter.prevent="onDragenter"
        @dragover.prevent
        @dragleave="onDragleave"
        @drop.prevent="onDrop"
      >
        <input
          ref="el"
          class="file-drop-input_control"
          type="file"
          :accept="accept"
          :multiple="multiple"
          v-bind="controlAttrs"
          @change="onChange"
        />
        <span class="file-drop-input_icon"><Icon name="upload" /></span>
        <span class="file-drop-input_text">
          {{ dropLabel }} <span class="file-drop-input_browse">{{ browseLabel }}</span>
        </span>
      </label>
    </slot>
    <ul v-if="value.length" class="file-drop-input_files">
      <li v-for="(file, i) in value" :key="`${i}-${file.name}`" class="file-drop-input_file">
        <span class="file-drop-input_file-icon"><Icon name="file" /></span>
        <span class="file-drop-input_name">{{ file.name }}</span>
        <span class="file-drop-input_size">{{ formatSize(file.size) }}</span>
        <button
          class="input_button"
          type="button"
          :aria-label="`${removeLabel} ${file.name}`"
          :disabled="disabled"
          @click="remove(i)"
        >
          <Icon name="close" />
        </button>
      </li>
    </ul>
    <template v-if="$slots.right" #right><slot name="right" /></template>
  </InputBox>
</template>
