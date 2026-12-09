<script setup lang="ts">
// An item of a <Dropdown>: a `menuitem` button, a link with `to`, or a
// `menuitemcheckbox` / `menuitemradio` with `type` (then `checked`). Activating
// it emits `select` and closes the menu — except checkable items, which keep
// it open to toggle several. Disabled items stay focusable (APG).
import { computed, inject, type Component } from 'vue'
import Icon from '../_internal/Icon.vue'
import Link from '../_internal/Link.vue'
import Media from '../_internal/Media.vue'
import { dropdownKey } from '../dropdown/context'

defineOptions({ name: 'OdDropdownItem' })

const props = defineProps<{
  icon?: string | Component
  to?: string | object
  // Shortcut text on the inline-end (e.g. "⌘K").
  hint?: string
  danger?: boolean
  disabled?: boolean
  // Checkable item; shows a check mark when `checked`.
  type?: 'checkbox' | 'radio'
  checked?: boolean
}>()

const emit = defineEmits<{ select: [event: MouseEvent] }>()

const dropdown = inject(dropdownKey, null)
const role = computed(() => (props.type ? `menuitem${props.type}` : 'menuitem'))

function onClick(event: MouseEvent) {
  if (props.disabled) return event.preventDefault()
  emit('select', event)
  if (!props.type) dropdown?.close()
}
</script>

<template>
  <!-- A disabled link has no route: it renders as a button. -->
  <Link
    :to="disabled ? undefined : to"
    fallback="button"
    class="dropdown_item"
    :class="{ danger, disabled }"
    :role="role"
    tabindex="-1"
    :aria-disabled="disabled || undefined"
    :aria-checked="type ? !!checked : undefined"
    @click="onClick"
  >
    <span v-if="icon || type || $slots.icon" class="dropdown_icon">
      <template v-if="type"><Icon v-if="checked" name="check" /></template>
      <slot v-else name="icon"><Media v-if="icon" :src="icon" /></slot>
    </span>
    <span class="dropdown_text"><slot /></span>
    <span v-if="hint" class="dropdown_hint">{{ hint }}</span>
  </Link>
</template>
