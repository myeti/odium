<script lang="ts">
import type { Component } from 'vue'

export type CommandItem = {
  id: string
  label: string
  // Commands sharing a group are listed under its label.
  group?: string
  description?: string
  // Image URL or component (e.g. an icon).
  icon?: string | Component
  // Keys shown on the inline-end (e.g. ['⌘', 'S']). Informative only: the
  // palette doesn't bind them.
  shortcut?: string[]
  // Extra search terms.
  keywords?: string[]
  // Route, navigated to when the command runs (with vue-router when installed).
  to?: string | object
  disabled?: boolean
  action?: () => void
}
</script>

<script setup lang="ts">
// A ⌘K command menu: a native <dialog> opened with showModal() (top layer,
// inert background, Escape), toggled by a global hotkey. Its search input is
// an ARIA combobox: it keeps the focus and references the active option of
// the listbox with aria-activedescendant. Options are filtered and ranked as
// you type (utils/command-palette), grouped under their group's label.
import { computed, getCurrentInstance, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { isHotkey, keyShortcuts, nextEnabled, searchCommands } from '../../utils'
import Icon from '../_internal/Icon.vue'
import Media from '../_internal/Media.vue'

defineOptions({ name: 'OdCommandPalette' })

const props = withDefaults(
  defineProps<{
    items: readonly CommandItem[]
    placeholder?: string
    // Accessible name of the dialog, the input and the list.
    label?: string
    emptyLabel?: string
    // Meta + key on Apple platforms, Ctrl + key elsewhere, toggles the
    // palette; false: no hotkey.
    hotkey?: string | false
    // Maximum number of results.
    limit?: number
    // Footer hints.
    navigateLabel?: string
    selectLabel?: string
    closeLabel?: string
  }>(),
  {
    placeholder: 'Search commands…',
    label: 'Command palette',
    emptyLabel: 'No results',
    hotkey: 'k',
    navigateLabel: 'to navigate',
    selectLabel: 'to select',
    closeLabel: 'to close',
  },
)

const emit = defineEmits<{ select: [item: CommandItem] }>()

const open = defineModel<boolean>('open', { default: false })

const listId = useId()
const dialog = ref<HTMLDialogElement>()
const input = ref<HTMLInputElement>()
const list = ref<HTMLElement>()
const query = ref('')
const search = computed(() => searchCommands(props.items, query.value, props.limit))
const results = computed(() => search.value.results)
// Each option with its index in `results`, for the ids and the active one.
const sections = computed(() => {
  let index = 0
  return search.value.sections.map(({ group, items }) => ({
    group,
    options: items.map((item) => ({ item, index: index++ })),
  }))
})
const active = ref(nextEnabled(results.value, -1))
const activeId = computed(() => (active.value >= 0 ? `${listId}-${active.value}` : undefined))
const router = getCurrentInstance()?.appContext.config.globalProperties.$router as unknown as
  { push: (to: string | object) => unknown } | undefined
let previousFocus: HTMLElement | null = null
let pressedOutside = false

// A new query activates the first enabled result…
watch(query, () => {
  active.value = nextEnabled(results.value, -1)
  if (list.value) list.value.scrollTop = 0
})
// …and changed items keep the active one when it's still there.
watch(results, (items) => {
  if (!items[active.value] || items[active.value].disabled) active.value = nextEnabled(items, -1)
})

const sync = (value: boolean) => {
  const el = dialog.value
  if (!el) return
  if (value && !el.open) {
    previousFocus = document.activeElement as HTMLElement | null
    query.value = ''
    active.value = nextEnabled(results.value, -1)
    el.showModal()
    input.value?.focus()
    if (list.value) list.value.scrollTop = 0
  } else if (!value && el.open) {
    el.close()
  }
}

watch(open, sync, { flush: 'post' })

// The hotkey, wherever the focus is.
const onHotkey = (event: KeyboardEvent) => {
  if (!props.hotkey || !isHotkey(event, props.hotkey)) return
  event.preventDefault()
  if (!event.repeat) open.value = !open.value
}

onMounted(() => {
  sync(open.value)
  document.addEventListener('keydown', onHotkey)
})
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onHotkey)
  // Closing (rather than just removing) restores the focus.
  if (dialog.value?.open) dialog.value.close()
})

function run(item: CommandItem) {
  if (item.disabled) return
  open.value = false
  // Synchronously: the focus is back where it was before the command runs.
  dialog.value?.close()
  emit('select', item)
  item.action?.()
  if (item.to) {
    const external = typeof item.to === 'string' && /^([a-z][a-z\d+.-]*:|\/\/)/i.test(item.to)
    if (router && !external) router.push(item.to)
    else if (typeof item.to === 'string') location.assign(item.to)
  }
}

function move(step: 1 | -1) {
  active.value = nextEnabled(results.value, active.value, step)
  nextTick(() => list.value?.querySelector('.command-palette_option.active')?.scrollIntoView({ block: 'nearest' }))
}

function onKeydown(event: KeyboardEvent) {
  if (event.isComposing) return
  switch (event.key) {
    case 'ArrowDown':
    case 'ArrowUp':
      event.preventDefault()
      return move(event.key === 'ArrowDown' ? 1 : -1)
    case 'Enter': {
      const item = results.value[active.value]
      if (!item) return
      event.preventDefault()
      return run(item)
    }
  }
}

// The pointer activates the option it moves over (not one scrolled under it).
function hover(index: number) {
  if (index !== active.value && !results.value[index].disabled) active.value = index
}

// Escape: closed through the model, so a controlled `open` stays in charge.
const onCancel = (event: Event) => {
  event.preventDefault()
  open.value = false
}

const onClose = () => {
  if (open.value) open.value = false
  // The browser restores the focus; this covers a focus lost in the meantime.
  if ((!document.activeElement || document.activeElement === document.body) && previousFocus?.isConnected)
    previousFocus.focus()
  previousFocus = null
}

// A click on the ::backdrop targets the dialog, outside its box. Both ends of
// the click must be outside, so selecting text past the edge doesn't close it.
const outside = (event: MouseEvent) => {
  const el = dialog.value
  if (!el || event.target !== el) return false
  const r = el.getBoundingClientRect()
  return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom
}
const onPointerdown = (event: PointerEvent) => {
  pressedOutside = outside(event)
  // The input keeps the focus (the list's own target is its scrollbar).
  if (event.target !== input.value && event.target !== list.value) event.preventDefault()
}
const onClick = (event: MouseEvent) => {
  if (pressedOutside && outside(event)) open.value = false
  pressedOutside = false
}
</script>

<template>
  <dialog
    ref="dialog"
    class="command-palette"
    :aria-label="label"
    @cancel="onCancel"
    @close="onClose"
    @pointerdown="onPointerdown"
    @click="onClick"
  >
    <div class="command-palette_search">
      <span class="command-palette_search-icon"><Icon name="search" /></span>
      <input
        ref="input"
        v-model="query"
        class="command-palette_input"
        type="text"
        role="combobox"
        aria-expanded="true"
        aria-autocomplete="list"
        :aria-controls="listId"
        :aria-activedescendant="activeId"
        :aria-label="label"
        :placeholder="placeholder"
        autocomplete="off"
        spellcheck="false"
        @keydown="onKeydown"
      />
    </div>
    <div :id="listId" ref="list" class="command-palette_list" role="listbox" :aria-label="label">
      <div
        v-for="(section, s) in sections"
        :key="section.group ?? ''"
        class="command-palette_group"
        :role="section.group ? 'group' : 'presentation'"
        :aria-labelledby="section.group ? `${listId}-group-${s}` : undefined"
      >
        <div v-if="section.group" :id="`${listId}-group-${s}`" class="command-palette_group-label" role="presentation">
          {{ section.group }}
        </div>
        <div
          v-for="{ item, index } in section.options"
          :id="`${listId}-${index}`"
          :key="item.id"
          class="command-palette_option"
          :class="{ active: index === active, disabled: item.disabled }"
          role="option"
          :aria-selected="index === active"
          :aria-disabled="item.disabled || undefined"
          :aria-keyshortcuts="keyShortcuts(item.shortcut)"
          @pointermove="hover(index)"
          @click="run(item)"
        >
          <span v-if="item.icon" class="command-palette_icon"><Media :src="item.icon" /></span>
          <span class="command-palette_text">
            <span class="command-palette_label">{{ item.label }}</span>
            <span v-if="item.description" class="command-palette_description">{{ item.description }}</span>
          </span>
          <!-- Exposed with aria-keyshortcuts. -->
          <span v-if="item.shortcut?.length" class="command-palette_shortcut" aria-hidden="true">
            <kbd v-for="(key, k) in item.shortcut" :key="k" class="command-palette_key">{{ key }}</kbd>
          </span>
        </div>
      </div>
    </div>
    <p class="command-palette_empty" role="status">{{ results.length ? '' : emptyLabel }}</p>
    <!-- A visual aid: the combobox role already conveys the keys. -->
    <footer class="command-palette_footer" aria-hidden="true">
      <span class="command-palette_hint"
        ><kbd class="command-palette_key">↑</kbd><kbd class="command-palette_key">↓</kbd>{{ navigateLabel }}</span
      >
      <span class="command-palette_hint"><kbd class="command-palette_key">↵</kbd>{{ selectLabel }}</span>
      <span class="command-palette_hint"><kbd class="command-palette_key">Esc</kbd>{{ closeLabel }}</span>
    </footer>
  </dialog>
</template>
