<script setup lang="ts">
import { computed } from 'vue'
import { clamp, percent } from '../../utils'
import InputBox from '../_internal/InputBox.vue'
import { useControl, type ControlProps } from '../_internal/useControl'

defineOptions({ name: 'OdRangeInput', inheritAttrs: false })

const props = withDefaults(
  defineProps<
    ControlProps & {
      min?: number
      max?: number
      step?: number
      showValue?: boolean
      name?: string
      fromLabel?: string
      toLabel?: string
    }
  >(),
  { min: 0, max: 100, step: 1, showValue: true, fromLabel: 'Minimum', toLabel: 'Maximum' },
)

const value = defineModel<[number, number]>()

// Shown value: the model, or the full range until set.
const current = computed<[number, number]>(() => {
  const [from = props.min, to = props.max] = value.value ?? []
  const a = clamp(from, props.min, props.max)
  return [a, clamp(to, a, props.max)]
})
const from = computed(() => percent(current.value[0], props.min, props.max))
const to = computed(() => percent(current.value[1], props.min, props.max))

const { field, id, el, box, valid, invalid, boxAttrs, controlAttrs } = useControl(props, current, { group: true })

// `id`, ARIA and user attributes go on the group; `disabled` and `name` on
// both inputs.
const groupAttrs = computed(() => {
  const { disabled: _disabled, required: _required, ...rest } = controlAttrs.value
  return rest
})

// Keeps `from <= to` by clamping the moved thumb; the DOM is reset too, as the
// model may not change.
function onInput(event: Event, index: 0 | 1) {
  const input = event.target as HTMLInputElement
  const [a, b] = current.value
  const next = index === 0 ? Math.min(Number(input.value), b) : Math.max(Number(input.value), a)
  input.value = String(next)
  value.value = index === 0 ? [next, b] : [a, next]
}
</script>

<template>
  <InputBox ref="box" :icon="icon" :valid="valid" :invalid="invalid" :disabled="disabled" bare v-bind="boxAttrs">
    <template v-if="$slots.left" #left><slot name="left" /></template>
    <slot name="main" v-bind="groupAttrs">
      <div
        class="range-input"
        role="group"
        :aria-labelledby="field?.labelId.value"
        :style="{ '--od-range-input-from': `${from}%`, '--od-range-input-to': `${to}%` }"
        v-bind="groupAttrs"
      >
        <div class="range-input_track"><div class="range-input_fill" /></div>
        <input
          :id="`${id}-from`"
          ref="el"
          class="range-input_control"
          :class="{ front: from > 50 }"
          type="range"
          :name="name"
          :min="min"
          :max="max"
          :step="step"
          :value="current[0]"
          :disabled="disabled"
          :aria-label="fromLabel"
          @input="onInput($event, 0)"
        />
        <input
          :id="`${id}-to`"
          class="range-input_control"
          type="range"
          :name="name"
          :min="min"
          :max="max"
          :step="step"
          :value="current[1]"
          :disabled="disabled"
          :aria-label="toLabel"
          @input="onInput($event, 1)"
        />
      </div>
    </slot>
    <template v-if="showValue" #extra>
      <output class="range-input_value" :for="`${id}-from ${id}-to`">{{ current[0] }} – {{ current[1] }}</output>
    </template>
    <template v-if="$slots.right" #right><slot name="right" /></template>
  </InputBox>
</template>
