<script setup lang="ts">
import InputBox from '../_internal/InputBox.vue'
import { useControl, type ControlProps } from '../_internal/useControl'

defineOptions({ name: 'OdStringInput', inheritAttrs: false })

const props = withDefaults(defineProps<ControlProps & { type?: 'text' | 'email' | 'url' | 'tel' | 'search' }>(), {
  type: 'text',
})

const value = defineModel<string>({ default: '' })

const { el, box, valid, invalid, boxAttrs, controlAttrs } = useControl(props, value, {
  suggest: { query: value, pick: (v) => (value.value = v) },
})

defineExpose({ focus: () => el.value?.focus() })
</script>

<template>
  <InputBox ref="box" :icon="icon" :valid="valid" :invalid="invalid" :disabled="disabled" v-bind="boxAttrs">
    <template v-if="$slots.left" #left><slot name="left" /></template>
    <slot name="main" v-bind="controlAttrs">
      <input ref="el" v-model="value" class="input_control" :type="type" v-bind="controlAttrs" />
    </slot>
    <template v-if="$slots.right" #right><slot name="right" /></template>
  </InputBox>
</template>
