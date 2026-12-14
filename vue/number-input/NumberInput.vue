<script setup lang="ts">
import { computed } from 'vue'
import Icon from '../_internal/Icon.vue'
import InputBox from '../_internal/InputBox.vue'
import { useControl, type ControlProps } from '../_internal/useControl'

defineOptions({ name: 'OdNumberInput', inheritAttrs: false })

const props = withDefaults(
  defineProps<
    ControlProps & {
      min?: number
      max?: number
      step?: number
      stepper?: boolean
      decrementLabel?: string
      incrementLabel?: string
    }
  >(),
  { step: 1, stepper: true, decrementLabel: 'Decrease', incrementLabel: 'Increase' },
)

const value = defineModel<number | null>({ default: null })

// v-model on a number input casts to a number ('' when empty) and doesn't
// rewrite what is being typed ("1.0" stays "1.0").
const model = computed({
  get: () => value.value ?? '',
  set: (v: number | string) => {
    if (v === '') return void (value.value = null)
    const parsed = Number(v)
    if (!Number.isNaN(parsed)) value.value = parsed
  },
})

const { el, box, valid, invalid, boxAttrs, controlAttrs } = useControl(props, value, {
  suggest: {
    query: computed(() => String(value.value ?? '')),
    pick: (v) => {
      const parsed = Number(v)
      if (!Number.isNaN(parsed)) value.value = parsed
    },
  },
})

const atMin = computed(() => value.value != null && props.min != null && value.value <= props.min)
const atMax = computed(() => value.value != null && props.max != null && value.value >= props.max)

function stepBy(direction: 1 | -1) {
  const input = el.value as HTMLInputElement | null
  if (!input) return
  try {
    if (direction > 0) input.stepUp()
    else input.stepDown()
    value.value = Number.isNaN(input.valueAsNumber) ? null : input.valueAsNumber
  } catch {
    // Non-positive or invalid step throws InvalidStateError on native stepUp/stepDown.
  }
}

defineExpose({ focus: () => el.value?.focus() })
</script>

<template>
  <InputBox ref="box" :icon="icon" :valid="valid" :invalid="invalid" :disabled="disabled" v-bind="boxAttrs">
    <template v-if="$slots.left" #left><slot name="left" /></template>
    <slot name="main" v-bind="controlAttrs">
      <input
        ref="el"
        v-model="model"
        class="input_control number-input_control"
        type="number"
        inputmode="decimal"
        :min="min"
        :max="max"
        :step="step"
        v-bind="controlAttrs"
      />
    </slot>
    <!-- Out of the tab order: keyboard users step with the arrow keys.
         mousedown.prevent keeps the focus in the input. -->
    <template v-if="stepper" #extra>
      <span class="number-input_stepper">
        <button
          class="input_button"
          type="button"
          tabindex="-1"
          :aria-label="decrementLabel"
          :disabled="disabled || atMin"
          @mousedown.prevent
          @click="stepBy(-1)"
        >
          <Icon name="minus" />
        </button>
        <button
          class="input_button"
          type="button"
          tabindex="-1"
          :aria-label="incrementLabel"
          :disabled="disabled || atMax"
          @mousedown.prevent
          @click="stepBy(1)"
        >
          <Icon name="plus" />
        </button>
      </span>
    </template>
    <template v-if="$slots.right" #right><slot name="right" /></template>
  </InputBox>
</template>
