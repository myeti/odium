<script setup lang="ts" generic="V extends string | number">
// Searchable select (APG combobox with a listbox popup): typing in the input
// filters the options; the focus stays in the input and the active option is
// referenced with aria-activedescendant. One value, or several with
// `multiple` (shown as tags before the input). No free text: on blur the
// input shows the selection again. The list is a top-layer popover kept under
// the box by utils/anchor.
import { computed, mergeProps, nextTick, onUnmounted, ref, useId, watch } from 'vue'
import Icon from '../_internal/Icon.vue'
import InputBox from '../_internal/InputBox.vue'
import { useControl, type ControlProps } from '../_internal/useControl'
import { anchor, matchOptions, moveActive, normalizeOptions, type Option, type OptionObject } from '../../utils'

defineOptions({ name: 'OdCombobox', inheritAttrs: false })

const props = withDefaults(
  defineProps<
    ControlProps & {
      options: Option<V>[]
      // Several values (an array), shown as tags. Not reactive.
      multiple?: boolean
      placeholder?: string
      // A button emptying the value.
      clearable?: boolean
      // Submitted as a hidden input (one per value with `multiple`).
      name?: string
      emptyLabel?: string
      clearLabel?: string
      removeLabel?: string
    }
  >(),
  { emptyLabel: 'No results', clearLabel: 'Clear', removeLabel: 'Remove' },
)

const value = defineModel<V | V[] | null>({ default: null })

const { field, el, box, valid, invalid, boxAttrs, controlAttrs } = useControl(props, value, { customRequired: true })

const listId = useId()
const popup = ref<HTMLElement>()
const open = ref(false)
const query = ref('')
// Single: the user typed since the last pick, the input shows the query
// instead of the selected label.
const editing = ref(false)
// Index (in `items`) of the active option, -1 for none.
const active = ref(-1)

const items = computed(() => normalizeOptions<V>(props.options))
const labelMap = computed(() => new Map(items.value.map((o) => [o.value, o.label])))
const values = computed<V[]>(() =>
  props.multiple ? (Array.isArray(value.value) ? value.value : []) : value.value == null ? [] : [value.value as V],
)
const selectedSet = computed(() => new Set(values.value))
const labelOf = (v: V) => labelMap.value.get(v) ?? String(v)
const isSelected = (option: OptionObject<V>) => selectedSet.value.has(option.value)

const searching = computed(() => props.multiple || editing.value)
const text = computed(() => (searching.value ? query.value : values.value.length ? labelOf(values.value[0]) : ''))
const visible = computed(() => matchOptions(items.value, searching.value ? query.value : ''))
const optionId = (i: number) => `${listId}-${i}`
const activeId = computed(() =>
  open.value && visible.value.includes(active.value) ? optionId(active.value) : undefined,
)
// Hidden inputs: one per value, or a single one (empty when null).
const submitted = computed(() =>
  props.multiple ? values.value.map(String) : [values.value.length ? String(values.value[0]) : ''],
)

function show(step: -1 | 0 | 1 = 0) {
  open.value = true
  // Single: starts from the selected option.
  const current = props.multiple
    ? undefined
    : visible.value.find((i) => isSelected(items.value[i]) && !items.value[i].disabled)
  active.value = current ?? (step ? moveActive(items.value, visible.value, -1, step) : -1)
}

function close() {
  open.value = false
  active.value = -1
}

// Drops the typed text: the input shows the selection again.
function reset() {
  query.value = ''
  editing.value = false
}

function pick(i: number) {
  const option = items.value[i]
  if (!option || option.disabled) return
  if (props.multiple) {
    // Picking a selected option unselects it; the list stays open.
    value.value = isSelected(option) ? values.value.filter((v) => v !== option.value) : [...values.value, option.value]
    query.value = ''
    active.value = i
  } else {
    value.value = option.value
    reset()
    close()
  }
}

function remove(v: V) {
  value.value = values.value.filter((x) => x !== v)
  // The remove button disappears: keep the focus in the control.
  el.value?.focus()
}

function clear() {
  value.value = props.multiple ? [] : null
  reset()
  el.value?.focus()
}

function scrollToActive() {
  nextTick(() => popup.value?.querySelector('.combobox_option.active')?.scrollIntoView({ block: 'nearest' }))
}

function onInput(event: Event) {
  query.value = (event.target as HTMLInputElement).value
  editing.value = true
  open.value = true
  // The first match is active, so Enter picks it.
  active.value = query.value.trim() ? moveActive(items.value, visible.value, -1, 1) : -1
  scrollToActive()
}

function onKeydown(event: KeyboardEvent) {
  // The user's own handler runs first (merged before ours).
  if (event.defaultPrevented || event.isComposing) return
  switch (event.key) {
    case 'ArrowDown':
    case 'ArrowUp': {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      // Alt+↓ opens without moving, Alt+↑ closes.
      if (event.altKey) {
        if (step === -1) close()
        else if (!open.value) show()
        return
      }
      if (!open.value) show(step)
      else active.value = moveActive(items.value, visible.value, active.value, step)
      scrollToActive()
      break
    }
    case 'Enter':
      // Never submits the form while the list is open.
      if (!open.value) return
      event.preventDefault()
      if (active.value >= 0 && visible.value.includes(active.value)) pick(active.value)
      break
    case 'Escape':
      if (open.value) {
        event.preventDefault()
        close()
      } else if (query.value || editing.value) {
        event.preventDefault()
        reset()
      }
      break
    case 'Tab':
      close()
      break
    case 'Backspace':
      if (props.multiple && !query.value && values.value.length) value.value = values.value.slice(0, -1)
  }
}

// The pointer anywhere in the box keeps the focus in the input; outside the
// input and the buttons, it toggles the list.
function onBoxPointerdown(event: PointerEvent) {
  if (props.disabled || event.button !== 0) return
  const target = event.target as Element
  if (popup.value?.contains(target)) return
  if (target === el.value) {
    if (!open.value) show()
    return
  }
  event.preventDefault()
  el.value?.focus()
  if (target.closest('button')) return
  if (open.value) close()
  else show()
}

function onBoxFocusout(event: FocusEvent) {
  if (box.value?.$el.contains(event.relatedTarget as Node | null)) return
  close()
  reset()
}

function onOutside(event: PointerEvent) {
  if (!box.value?.$el.contains(event.target as Node)) close()
}

function hover(i: number) {
  if (!items.value[i].disabled) active.value = i
}

watch(visible, (next) => {
  if (active.value >= 0 && !next.includes(active.value)) active.value = -1
})

defineExpose({ focus: () => el.value?.focus() })

// Bound on the input (or the `main` slot's control).
const inputAttrs = computed(() =>
  mergeProps(controlAttrs.value, {
    role: 'combobox',
    'aria-autocomplete': 'list' as const,
    'aria-expanded': open.value,
    'aria-controls': listId,
    'aria-activedescendant': activeId.value,
    placeholder: props.multiple && values.value.length ? undefined : props.placeholder,
    value: text.value,
    onInput,
    onKeydown,
  }),
)

// Shows the popover under the box, at least as wide as it.
let release: (() => void) | undefined
function sync() {
  release?.()
  release = undefined
  const node = popup.value
  const target = box.value?.$el as HTMLElement | undefined
  if (!node || !target) return
  if (open.value) {
    if (!node.matches(':popover-open')) node.showPopover()
    const fit = () => (node.style.minInlineSize = `${target.getBoundingClientRect().width}px`)
    fit()
    const stop = anchor(node, target, { align: 'start', onPlace: fit })
    document.addEventListener('pointerdown', onOutside, true)
    release = () => {
      stop()
      document.removeEventListener('pointerdown', onOutside, true)
    }
  } else if (node.matches(':popover-open')) {
    node.hidePopover()
  }
}

watch(open, sync, { flush: 'post' })
onUnmounted(() => release?.())
</script>

<template>
  <InputBox
    ref="box"
    class="combobox"
    :class="{ multiple, open }"
    :icon="icon"
    :valid="valid"
    :invalid="invalid"
    :disabled="disabled"
    v-bind="boxAttrs"
    @pointerdown="onBoxPointerdown"
    @focusout="onBoxFocusout"
  >
    <template v-if="$slots.left" #left><slot name="left" /></template>
    <template v-if="multiple">
      <span v-for="v in values" :key="v" class="combobox_tag">
        <span class="combobox_tag-text">{{ labelOf(v) }}</span>
        <button
          class="combobox_remove"
          type="button"
          :aria-label="`${removeLabel} ${labelOf(v)}`"
          :disabled="disabled"
          @click="remove(v)"
        >
          <Icon name="close" />
        </button>
      </span>
    </template>
    <slot name="main" v-bind="inputAttrs">
      <input ref="el" class="input_control combobox_control" type="text" autocomplete="off" v-bind="inputAttrs" />
    </slot>
    <template v-if="name">
      <input v-for="(v, i) in submitted" :key="i" type="hidden" :name="name" :value="v" :disabled="disabled" />
    </template>
    <template #extra>
      <button
        v-if="clearable && values.length"
        class="input_button combobox_clear"
        type="button"
        :aria-label="clearLabel"
        :disabled="disabled"
        @click="clear"
      >
        <Icon name="close" />
      </button>
      <span class="combobox_arrow"
        ><slot name="arrow"><Icon name="chevronDown" /></slot
      ></span>
      <div ref="popup" popover="manual" class="combobox_popup">
        <ul
          :id="listId"
          class="combobox_list"
          role="listbox"
          :aria-labelledby="field?.labelId.value"
          :aria-multiselectable="multiple || undefined"
        >
          <li
            v-for="i in visible"
            :id="optionId(i)"
            :key="i"
            :class="[
              'combobox_option',
              { active: i === active, selected: isSelected(items[i]), disabled: items[i].disabled },
            ]"
            role="option"
            :aria-selected="multiple ? isSelected(items[i]) : i === active"
            :aria-disabled="items[i].disabled || undefined"
            @pointerdown.prevent
            @pointermove="hover(i)"
            @click="pick(i)"
          >
            <span class="combobox_check"><Icon name="check" /></span>
            <span class="combobox_label">{{ items[i].label }}</span>
            <span v-if="items[i].hint" class="combobox_hint">{{ items[i].hint }}</span>
          </li>
        </ul>
        <div class="combobox_empty" role="status">{{ visible.length ? '' : emptyLabel }}</div>
      </div>
    </template>
    <template v-if="$slots.right" #right><slot name="right" /></template>
  </InputBox>
</template>
