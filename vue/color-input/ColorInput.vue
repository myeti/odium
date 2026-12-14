<script lang="ts">
// A plain color (its own label) or an object.
export type ColorInputSwatch = string | { value: string; label?: string }
</script>

<script setup lang="ts">
// A native color picker (drawn as a swatch) and a hex text input, kept in
// sync; optional preset swatches below. The text input is the control: it
// carries the id, the validity and the form value.
import { computed, ref, useAttrs, watch } from 'vue'
import { toneClasses } from '../../utils'
import InputBox from '../_internal/InputBox.vue'
import { useControl, type ControlProps } from '../_internal/useControl'
import { normalizeHex, normalizeSwatches, swatchKeyIndex } from '../../utils/color-input'

defineOptions({ name: 'OdColorInput', inheritAttrs: false })

const props = withDefaults(
  defineProps<ControlProps & { swatches?: ColorInputSwatch[]; pickerLabel?: string; swatchesLabel?: string }>(),
  { pickerLabel: 'Pick a color', swatchesLabel: 'Preset colors' },
)

// "#rrggbb", or "" when empty.
const value = defineModel<string>({ default: '' })

const attrs = useAttrs()
const { el, box, valid, invalid, boxAttrs, controlAttrs } = useControl(props, value)
// Tones and `small` belong on the inner InputBox, not the outer `.color-input` wrapper.
const wrapperAttrs = computed(() => {
  const { class: _class, ...rest } = boxAttrs.value
  return { ...rest, class: attrs.class }
})

defineExpose({ focus: () => el.value?.focus() })

// What's typed, kept as is while it is a valid color (or empty): no rewrite
// under the caret. Normalized (or reverted) when committed.
const text = ref(value.value)
watch(value, (v) => {
  if ((normalizeHex(text.value) ?? '') !== v) text.value = v
})

function onInput(event: Event) {
  text.value = (event.target as HTMLInputElement).value
  const hex = text.value.trim() === '' ? '' : normalizeHex(text.value)
  if (hex !== null) value.value = hex
}

const onCommit = () => (text.value = value.value)

const items = computed(() => normalizeSwatches(props.swatches ?? []))
const checked = computed(() => items.value.findIndex((s) => s.value === value.value))
// By index: v-for ref arrays don't keep the source order.
const swatchEls: (HTMLButtonElement | null)[] = []

function onSwatchKeydown(event: KeyboardEvent, index: number) {
  const next = swatchKeyIndex(event.key, event.currentTarget as Element, index, items.value.length)
  if (next === null) return
  event.preventDefault()
  value.value = items.value[next].value
  swatchEls[next]?.focus()
}
</script>

<template>
  <div class="color-input" v-bind="wrapperAttrs">
    <InputBox
      ref="box"
      :class="[toneClasses(props), { small }]"
      :icon="icon"
      :valid="valid"
      :invalid="invalid"
      :disabled="disabled"
    >
      <template v-if="$slots.left" #left><slot name="left" /></template>
      <slot name="main" v-bind="controlAttrs">
        <input
          class="color-input_picker"
          type="color"
          :value="value || '#000000'"
          :aria-label="pickerLabel"
          :disabled="disabled"
          @input="value = normalizeHex(($event.target as HTMLInputElement).value) ?? value"
        />
        <input
          ref="el"
          class="input_control color-input_control"
          type="text"
          :value="text"
          maxlength="7"
          pattern="#?([0-9a-fA-F]{3}){1,2}"
          spellcheck="false"
          autocomplete="off"
          v-bind="controlAttrs"
          @input="onInput"
          @change="onCommit"
        />
      </slot>
      <template v-if="$slots.right" #right><slot name="right" /></template>
    </InputBox>
    <!-- A radio group: one tab stop, arrow keys move and select. -->
    <div v-if="items.length" class="color-input_swatches" role="radiogroup" :aria-label="swatchesLabel">
      <button
        v-for="(swatch, i) in items"
        :key="swatch.value"
        :ref="(node) => (swatchEls[i] = node as HTMLButtonElement | null)"
        class="color-input_swatch"
        type="button"
        role="radio"
        :aria-checked="i === checked"
        :aria-label="swatch.label"
        :tabindex="i === checked || (checked === -1 && i === 0) ? 0 : -1"
        :disabled="disabled"
        :style="{ backgroundColor: swatch.value }"
        @click="value = swatch.value"
        @keydown="onSwatchKeydown($event, i)"
      />
    </div>
  </div>
</template>
