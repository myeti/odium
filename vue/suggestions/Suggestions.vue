<script setup lang="ts">
// Combo list of potential values for the control of the same Field, filtered
// from `items` or fetched with `onInput`. Implements the ARIA combobox pattern:
// the control's input owns the focus, options are referenced with
// aria-activedescendant.
import { computed, inject, nextTick, onUnmounted, ref, shallowRef, useId, watch } from 'vue'
import { anchor, filterOptions, normalizeOptions, type Option, type OptionObject } from '../../utils'
import { fieldKey } from '../field/context'

defineOptions({ name: 'OdSuggestions' })

const props = withDefaults(
  defineProps<{
    items?: Option<string>[]
    onInput?: (query: string) => Option<string>[] | Promise<Option<string>[]>
    limit?: number
    minChars?: number
    debounce?: number
  }>(),
  { limit: 8, minChars: 0, debounce: 150 },
)

const field = inject(fieldKey, null)
const listId = useId()
const popup = ref<HTMLElement>()
const expanded = ref(false)
const active = ref(-1)
const results = shallowRef<OptionObject<string>[]>([])
const control = computed(() => field?.control.value)
const open = computed(() => expanded.value && results.value.length > 0)
const activeId = computed(() => (open.value && active.value >= 0 ? `${listId}-${active.value}` : undefined))

let timer: ReturnType<typeof setTimeout> | undefined
let request = 0

async function update(query: string) {
  const current = ++request
  if (query.length < props.minChars) return (results.value = [])
  let items: Option<string>[]
  try {
    items = props.onInput ? await props.onInput(query) : (props.items ?? [])
  } catch {
    if (current === request) results.value = []
    return
  }
  if (current !== request) return
  const options = normalizeOptions(items)
  const exclude = control.value?.exclude?.value ?? []
  const excluded = new Set(exclude)
  results.value = props.onInput
    ? options.filter((o) => !excluded.has(o.value)).slice(0, Math.max(0, props.limit))
    : filterOptions(options, query, { limit: props.limit, exclude })
  active.value = -1
}

// Results follow the query, items, and excluded values…
watch(
  () =>
    [
      control.value?.query.value ?? '',
      props.items,
      control.value?.exclude?.value,
      props.limit,
      props.minChars,
    ] as const,
  ([query]) => {
    clearTimeout(timer)
    timer = setTimeout(() => void update(query), props.onInput ? props.debounce : 0)
  },
)

// …but only typing opens the list (not a picked or programmatic value).
function onTyping() {
  expanded.value = true
}

function show() {
  expanded.value = true
  update(control.value?.query.value ?? '')
}

function pick(option: OptionObject<string>) {
  control.value?.pick(option.value)
  expanded.value = false
}

function onKeydown(event: KeyboardEvent) {
  const count = results.value.length
  switch (event.key) {
    case 'ArrowDown':
    case 'ArrowUp':
      event.preventDefault()
      if (!open.value) return show()
      if (event.key === 'ArrowDown') active.value = active.value + 1 >= count ? 0 : active.value + 1
      else active.value = active.value - 1 < 0 ? count - 1 : active.value - 1
      nextTick(() => popup.value?.querySelector('.suggestions_item.active')?.scrollIntoView({ block: 'nearest' }))
      break
    case 'Enter':
      if (open.value && active.value >= 0) {
        event.preventDefault()
        pick(results.value[active.value])
      }
      break
    case 'Escape':
      if (open.value) {
        event.preventDefault()
        expanded.value = false
      }
      break
    case 'Tab':
      expanded.value = false
  }
}

// Close when the focus leaves the control.
function onFocusout(event: FocusEvent) {
  if (!control.value?.anchor()?.contains(event.relatedTarget as Node)) expanded.value = false
}

watch(
  () => [control.value?.anchor(), control.value?.input()] as const,
  ([target, input], _, onCleanup) => {
    target?.addEventListener('focusout', onFocusout)
    input?.addEventListener('input', onTyping)
    onCleanup(() => {
      target?.removeEventListener('focusout', onFocusout)
      input?.removeEventListener('input', onTyping)
    })
  },
  { immediate: true, flush: 'post' },
)

let release: (() => void) | undefined
watch(
  open,
  (isOpen) => {
    const target = control.value?.anchor()
    if (!popup.value || !target) return
    release?.()
    release = undefined
    if (isOpen) {
      if (!popup.value.matches(':popover-open')) popup.value.showPopover()
      release = anchor(popup.value, target)
    } else if (popup.value.matches(':popover-open')) {
      popup.value.hidePopover()
    }
  },
  { flush: 'post' },
)

if (field) {
  field.suggestions.value = { listId, open, activeId, onKeydown }
  onUnmounted(() => (field.suggestions.value = null))
}
onUnmounted(() => {
  clearTimeout(timer)
  release?.()
})
</script>

<template>
  <div ref="popup" popover="manual" class="suggestions">
    <ul :id="listId" class="suggestions_list" role="listbox" :aria-labelledby="field?.labelId.value">
      <li
        v-for="(option, i) in results"
        :id="`${listId}-${i}`"
        :key="option.value"
        class="suggestions_item"
        :class="{ active: i === active }"
        role="option"
        :aria-selected="i === active"
        @pointerdown.prevent
        @click="pick(option)"
      >
        <span class="suggestions_label">{{ option.label }}</span>
        <span v-if="option.hint" class="suggestions_hint">{{ option.hint }}</span>
      </li>
    </ul>
  </div>
</template>
