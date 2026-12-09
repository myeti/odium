<script setup lang="ts">
import { watch } from 'vue'
import InputBox from '../_internal/InputBox.vue'
import { useControl, type ControlProps } from '../_internal/useControl'
import { autosize } from '../../utils'

defineOptions({ name: 'OdTextInput', inheritAttrs: false })

const props = withDefaults(defineProps<ControlProps & { rows?: number; maxRows?: number }>(), {
  rows: 3,
})

const value = defineModel<string>({ default: '' })

const { el, box, valid, invalid, boxAttrs, controlAttrs } = useControl(props, value)

// Fallback for browsers without `field-sizing: content` (no-op elsewhere).
watch([value, el], () => el.value && autosize(el.value as HTMLTextAreaElement), { flush: 'post' })
</script>

<template>
  <InputBox ref="box" :icon="icon" :valid="valid" :invalid="invalid" :disabled="disabled" v-bind="boxAttrs">
    <template v-if="$slots.left" #left><slot name="left" /></template>
    <slot name="main" v-bind="controlAttrs">
      <textarea
        ref="el"
        v-model="value"
        class="input_control text-input_control"
        :style="{ '--od-text-input-rows': rows, '--od-text-input-max-rows': maxRows }"
        v-bind="controlAttrs"
      />
    </slot>
    <template v-if="$slots.right" #right><slot name="right" /></template>
  </InputBox>
</template>
