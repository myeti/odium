<script lang="ts">
// A plain value (used as its own label) or an object.
export type ToggleInputOption<V = string> = V | { label: string; value: V; disabled?: boolean }
</script>

<script setup lang="ts" generic="V">
// Segmented control: one selected option (radios), or several with
// `multiple` (checkboxes). Native inputs give the keyboard behavior: arrow
// keys (following the reading direction) for radios, Space for checkboxes.
import { computed, toRaw, type ComponentPublicInstance } from 'vue'
import { normalizeOptions } from '../../utils'
import InputBox from '../_internal/InputBox.vue'
import { useControl, type ControlProps } from '../_internal/useControl'

defineOptions({ name: 'OdToggleInput', inheritAttrs: false })

const props = defineProps<
  ControlProps & {
    options: readonly ToggleInputOption<V>[]
    // Several selected options; the value is then an array. Not reactive.
    multiple?: boolean
    // Segments share the full width.
    stretch?: boolean
    name?: string
  }
>()

const value = defineModel<V | V[] | null>({ default: null })

const items = computed(() => normalizeOptions<V>(props.options))
const selected = computed<V[]>(() =>
  props.multiple ? (Array.isArray(value.value) ? value.value : []) : value.value == null ? [] : [value.value as V],
)

// Checkboxes have no group `required`: handled by the control.
const { field, id, el, box, valid, invalid, boxAttrs, controlAttrs } = useControl(props, value, {
  group: true,
  customRequired: props.multiple,
})

// `id`, ARIA and user attributes go on the group; `disabled` and the native
// `required` on each input.
const groupAttrs = computed(() => {
  const { disabled: _disabled, required: _required, 'aria-required': _ariaRequired, ...rest } = controlAttrs.value
  return rest
})

// The first enabled input carries the group's validity.
const validityIndex = computed(() => {
  const i = items.value.findIndex((o) => !o.disabled)
  return i === -1 ? 0 : i
})
const setEl = (node: Element | ComponentPublicInstance | null) => (el.value = node as HTMLInputElement | null)

// Values that aren't strings or numbers are submitted as their index.
const domValue = (v: V, i: number) => (typeof v === 'string' || typeof v === 'number' ? String(v) : String(i))
const same = (a: unknown, b: unknown) => toRaw(a) === toRaw(b)

function select(v: V, checked: boolean) {
  if (!props.multiple) return void (value.value = v)
  value.value = checked ? [...selected.value, v] : selected.value.filter((x) => !same(x, v))
}
</script>

<template>
  <InputBox ref="box" :icon="icon" :valid="valid" :invalid="invalid" :disabled="disabled" bare v-bind="boxAttrs">
    <template v-if="$slots.left" #left><slot name="left" /></template>
    <slot name="main" v-bind="groupAttrs">
      <div
        class="toggle-input"
        :class="{ stretch }"
        :role="multiple ? 'group' : 'radiogroup'"
        :aria-labelledby="field?.labelId.value"
        v-bind="groupAttrs"
        :aria-required="required || undefined"
      >
        <label v-for="(o, i) in items" :key="i" class="toggle-input_option" :class="{ disabled: o.disabled }">
          <input
            :ref="i === validityIndex ? setEl : undefined"
            class="toggle-input_control"
            :type="multiple ? 'checkbox' : 'radio'"
            :name="multiple ? name : (name ?? id)"
            :value="domValue(o.value, i)"
            :checked="selected.some((x) => same(x, o.value))"
            :required="!multiple && required"
            :disabled="disabled || o.disabled"
            @change="select(o.value, ($event.target as HTMLInputElement).checked)"
          />
          <span class="toggle-input_label">{{ o.label }}</span>
        </label>
      </div>
    </slot>
    <template v-if="$slots.right" #right><slot name="right" /></template>
  </InputBox>
</template>
