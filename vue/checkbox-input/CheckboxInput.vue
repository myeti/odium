<script setup lang="ts">
import InputBox from '../_internal/InputBox.vue'
import { useControl, type ControlProps } from '../_internal/useControl'

defineOptions({ name: 'OdCheckboxInput', inheritAttrs: false })

const props = defineProps<ControlProps & { label?: string; indeterminate?: boolean }>()

const value = defineModel<boolean>({ default: false })

const { el, box, valid, invalid, boxAttrs, controlAttrs } = useControl(props, value)
</script>

<template>
  <InputBox ref="box" :icon="icon" :valid="valid" :invalid="invalid" :disabled="disabled" bare v-bind="boxAttrs">
    <template v-if="$slots.left" #left><slot name="left" /></template>
    <slot name="main" v-bind="controlAttrs">
      <label class="checkbox-input">
        <input
          ref="el"
          v-model="value"
          class="checkbox-input_control"
          type="checkbox"
          :indeterminate="indeterminate || undefined"
          v-bind="controlAttrs"
        />
        <span v-if="label || $slots.default" class="checkbox-input_label"
          ><slot>{{ label }}</slot></span
        >
      </label>
    </slot>
    <template v-if="$slots.right" #right><slot name="right" /></template>
  </InputBox>
</template>
