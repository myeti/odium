<script setup lang="ts">
import { computed } from 'vue'
import { clamp, percent } from '../../utils'
import InputBox from '../_internal/InputBox.vue'
import { useControl, type ControlProps } from '../_internal/useControl'

defineOptions({ name: 'OdSliderInput', inheritAttrs: false })

const props = withDefaults(
  defineProps<ControlProps & { min?: number; max?: number; step?: number; showValue?: boolean }>(),
  {
    min: 0,
    max: 100,
    step: 1,
    showValue: true,
  },
)

const value = defineModel<number>()

// Shown value: the model, or `min` until set.
const current = computed(() => clamp(value.value ?? props.min, props.min, props.max))
const fill = computed(() => `${percent(current.value, props.min, props.max)}%`)

const { id, el, box, valid, invalid, boxAttrs, controlAttrs } = useControl(props, current)
</script>

<template>
  <InputBox ref="box" :icon="icon" :valid="valid" :invalid="invalid" :disabled="disabled" bare v-bind="boxAttrs">
    <template v-if="$slots.left" #left><slot name="left" /></template>
    <slot name="main" v-bind="controlAttrs">
      <div class="slider-input" :style="{ '--od-slider-input-fill': fill }">
        <div class="slider-input_track"><div class="slider-input_fill" /></div>
        <input
          ref="el"
          class="slider-input_control"
          type="range"
          :min="min"
          :max="max"
          :step="step"
          :value="current"
          v-bind="controlAttrs"
          @input="value = Number(($event.target as HTMLInputElement).value)"
        />
      </div>
    </slot>
    <template v-if="showValue" #extra>
      <output class="slider-input_value" :for="id">{{ current }}</output>
    </template>
    <template v-if="$slots.right" #right><slot name="right" /></template>
  </InputBox>
</template>
