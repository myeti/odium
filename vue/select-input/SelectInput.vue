<script setup lang="ts" generic="V extends string | number">
import { computed } from 'vue'
import Icon from '../_internal/Icon.vue'
import InputBox from '../_internal/InputBox.vue'
import { useControl, type ControlProps } from '../_internal/useControl'
import { normalizeOptions, type Option } from '../../utils'

defineOptions({ name: 'OdSelectInput', inheritAttrs: false })

const props = defineProps<ControlProps & { options: Option<V>[]; placeholder?: string }>()

const value = defineModel<V | null>({ default: null })

const { el, box, valid, invalid, boxAttrs, controlAttrs } = useControl(props, value)

const items = computed(() => normalizeOptions(props.options))
const index = computed(() => (value.value === null ? -1 : items.value.findIndex((o) => o.value === value.value)))
// Empty first option: the placeholder, or a blank while nothing is selected
// (otherwise the browser would show the first option). Its "" value makes
// native `required` work.
const empty = computed(() => props.placeholder !== undefined || index.value === -1)

// Option values are strings in the DOM: map back by position.
function onChange(event: Event) {
  const i = (event.target as HTMLSelectElement).selectedIndex - (empty.value ? 1 : 0)
  value.value = i < 0 ? null : items.value[i].value
}
</script>

<template>
  <InputBox ref="box" :icon="icon" :valid="valid" :invalid="invalid" :disabled="disabled" v-bind="boxAttrs">
    <template v-if="$slots.left" #left><slot name="left" /></template>
    <slot name="main" v-bind="controlAttrs">
      <select ref="el" class="input_control select-input_control" v-bind="controlAttrs" @change="onChange">
        <option v-if="empty" value="" disabled hidden :selected="index === -1">{{ placeholder }}</option>
        <option
          v-for="(option, i) in items"
          :key="i"
          :value="String(option.value)"
          :disabled="option.disabled"
          :selected="i === index"
        >
          {{ option.label }}
        </option>
      </select>
    </slot>
    <template #extra>
      <span class="select-input_arrow"
        ><slot name="arrow"><Icon name="chevronDown" /></slot
      ></span>
    </template>
    <template v-if="$slots.right" #right><slot name="right" /></template>
  </InputBox>
</template>
