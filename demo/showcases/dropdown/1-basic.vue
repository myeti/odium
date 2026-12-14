<script lang="ts">
export const meta = {
  title: 'Menu of actions',
  description:
    'label gives the default trigger, a button with a chevron. Items take an icon and a shortcut hint; one with a route is a link; separators group them, a danger item stands apart. ↓/↑, Home/End and type-ahead move, Escape closes.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Archive, Copy, Pencil, Share2, Trash2 } from '@lucide/vue'
import { Dropdown, DropdownItem, DropdownSeparator } from '@odium-ui/vue'

const last = ref('none')
</script>

<template>
  <div class="stack row">
    <Dropdown label="Actions">
      <DropdownItem :icon="Pencil" hint="E" @select="last = 'Edit'">Edit</DropdownItem>
      <DropdownItem :icon="Copy" hint="⌘D" @select="last = 'Duplicate'">Duplicate</DropdownItem>
      <DropdownItem :icon="Share2" to="/styleguide/navigation">Share link</DropdownItem>
      <DropdownItem :icon="Archive" disabled>Archive</DropdownItem>
      <DropdownSeparator />
      <DropdownItem :icon="Trash2" danger @select="last = 'Delete'">Delete</DropdownItem>
    </Dropdown>
  </div>
  <!-- demo -->
  <p class="text muted small">Last action: {{ last }}</p>
  <!-- /demo -->
</template>
