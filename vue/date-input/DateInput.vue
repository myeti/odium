<script setup lang="ts">
import InputBox from '../_internal/InputBox.vue'
import { useControl, type ControlProps } from '../_internal/useControl'

defineOptions({ name: 'OdDateInput', inheritAttrs: false })

const props = withDefaults(
  defineProps<
    ControlProps & { type?: 'date' | 'time' | 'datetime-local' | 'month' | 'week'; min?: string; max?: string }
  >(),
  { type: 'date' },
)

// Native format: "2026-12-08", "14:30", "2026-12-08T14:30", "2026-12", "2026-W50".
const value = defineModel<string>({ default: '' })

const { el, box, valid, invalid, boxAttrs, controlAttrs } = useControl(props, value)
</script>

<template>
  <InputBox ref="box" :icon="icon" :valid="valid" :invalid="invalid" :disabled="disabled" v-bind="boxAttrs">
    <template v-if="$slots.left" #left><slot name="left" /></template>
    <slot name="main" v-bind="controlAttrs">
      <input
        ref="el"
        v-model="value"
        class="input_control date-input_control"
        :type="type"
        :min="min"
        :max="max"
        v-bind="controlAttrs"
      />
    </slot>
    <template v-if="$slots.right" #right><slot name="right" /></template>
  </InputBox>
</template>
