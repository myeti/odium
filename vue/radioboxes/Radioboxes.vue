<script lang="ts">
// A plain value (used as its own label) or an object.
export type RadioboxesOption<V = string> = V | { label: string; value: V; hint?: string; disabled?: boolean }
</script>

<script setup lang="ts" generic="V">
import { computed, toRaw, type ComponentPublicInstance } from 'vue'
import { normalizeOptions } from '../../utils'
import InputBox from '../_internal/InputBox.vue'
import { useControl, type ControlProps } from '../_internal/useControl'

defineOptions({ name: 'OdRadioboxes', inheritAttrs: false })

const props = defineProps<ControlProps & { options: readonly RadioboxesOption<V>[]; inline?: boolean; name?: string }>()

const value = defineModel<V | null>({ default: null })

const items = computed(() => normalizeOptions<V>(props.options))

const { field, id, el, box, valid, invalid, boxAttrs, controlAttrs } = useControl(props, value, { group: true })

// `id`, ARIA and user attributes go on the group; `disabled` and the native
// `required` on each radio.
const groupAttrs = computed(() => {
  const { disabled: _disabled, required: _required, 'aria-required': _ariaRequired, ...rest } = controlAttrs.value
  return rest
})

// The first enabled radio carries the group's validity.
const validityIndex = computed(() => {
  const i = items.value.findIndex((o) => !o.disabled)
  return i === -1 ? 0 : i
})
const setEl = (node: Element | ComponentPublicInstance | null) => (el.value = node as HTMLInputElement | null)

// Values that aren't strings or numbers are submitted as their index.
const domValue = (v: V, i: number) => (typeof v === 'string' || typeof v === 'number' ? String(v) : String(i))
// Unwrap Vue reactive proxies so object values match their source option.
const same = (a: unknown, b: unknown) => toRaw(a) === toRaw(b)
</script>

<template>
  <InputBox ref="box" :icon="icon" :valid="valid" :invalid="invalid" :disabled="disabled" bare v-bind="boxAttrs">
    <template v-if="$slots.left" #left><slot name="left" /></template>
    <slot name="main" v-bind="groupAttrs">
      <div
        class="radioboxes"
        :class="{ inline }"
        role="radiogroup"
        :aria-labelledby="field?.labelId.value"
        v-bind="groupAttrs"
        :aria-required="required || undefined"
      >
        <label v-for="(o, i) in items" :key="i" class="radioboxes_option" :class="{ disabled: o.disabled }">
          <input
            :ref="i === validityIndex ? setEl : undefined"
            class="radioboxes_control"
            type="radio"
            :name="name ?? id"
            :value="domValue(o.value, i)"
            :checked="same(value, o.value)"
            :required="required"
            :disabled="disabled || o.disabled"
            :aria-describedby="o.hint ? `${id}-hint-${i}` : undefined"
            @change="value = o.value"
          />
          <span class="radioboxes_label">{{ o.label }}</span>
          <span v-if="o.hint" :id="`${id}-hint-${i}`" class="radioboxes_hint">{{ o.hint }}</span>
        </label>
      </div>
    </slot>
    <template v-if="$slots.right" #right><slot name="right" /></template>
  </InputBox>
</template>
