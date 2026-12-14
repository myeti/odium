<script lang="ts">
// A plain value (used as its own label) or an object.
export type CheckboxesOption<V = string> = V | { label: string; value: V; hint?: string; disabled?: boolean }
</script>

<script setup lang="ts" generic="V">
import { computed, toRaw, type ComponentPublicInstance } from 'vue'
import { normalizeOptions } from '../../utils'
import InputBox from '../_internal/InputBox.vue'
import { useControl, type ControlProps } from '../_internal/useControl'

defineOptions({ name: 'OdCheckboxes', inheritAttrs: false })

const props = defineProps<ControlProps & { options: readonly CheckboxesOption<V>[]; inline?: boolean; name?: string }>()

const value = defineModel<V[]>({ default: () => [] })

const items = computed(() => normalizeOptions<V>(props.options))

const { field, id, el, box, valid, invalid, boxAttrs, controlAttrs } = useControl(props, value, {
  group: true,
  customRequired: true,
})

// `id`, ARIA and user attributes go on the group; `disabled` on each checkbox.
const groupAttrs = computed(() => {
  const { disabled: _disabled, required: _required, ...rest } = controlAttrs.value
  return rest
})

// The first enabled checkbox carries the group's validity (disabled inputs are
// barred from HTML constraint validation).
const validityIndex = computed(() => {
  const i = items.value.findIndex((o) => !o.disabled)
  return i === -1 ? 0 : i
})
const setEl = (node: Element | ComponentPublicInstance | null) => (el.value = node as HTMLInputElement | null)

// Values that aren't strings or numbers are submitted as their index.
const domValue = (v: V, i: number) => (typeof v === 'string' || typeof v === 'number' ? String(v) : String(i))
const same = (a: unknown, b: unknown) => toRaw(a) === toRaw(b)

function toggle(v: V, checked: boolean) {
  value.value = checked ? [...value.value, v] : value.value.filter((x) => !same(x, v))
}
</script>

<template>
  <InputBox ref="box" :icon="icon" :valid="valid" :invalid="invalid" :disabled="disabled" bare v-bind="boxAttrs">
    <template v-if="$slots.left" #left><slot name="left" /></template>
    <slot name="main" v-bind="groupAttrs">
      <div
        class="checkboxes"
        :class="{ inline }"
        role="group"
        :aria-labelledby="field?.labelId.value"
        v-bind="groupAttrs"
      >
        <label v-for="(o, i) in items" :key="i" class="checkboxes_option" :class="{ disabled: o.disabled }">
          <input
            :ref="i === validityIndex ? setEl : undefined"
            class="checkboxes_control"
            type="checkbox"
            :name="name"
            :value="domValue(o.value, i)"
            :checked="value.some((x) => same(x, o.value))"
            :disabled="disabled || o.disabled"
            :aria-describedby="o.hint ? `${id}-hint-${i}` : undefined"
            @change="toggle(o.value, ($event.target as HTMLInputElement).checked)"
          />
          <span class="checkboxes_label">{{ o.label }}</span>
          <span v-if="o.hint" :id="`${id}-hint-${i}`" class="checkboxes_hint">{{ o.hint }}</span>
        </label>
      </div>
    </slot>
    <template v-if="$slots.right" #right><slot name="right" /></template>
  </InputBox>
</template>
