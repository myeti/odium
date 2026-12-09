<script lang="ts">
export const meta = {
  title: 'Shortcuts and disabled',
  description:
    "A command can show its keyboard shortcut, announced as aria-keyshortcuts; the palette doesn't bind it. A disabled command is shown but skipped by the arrow keys and can't be run.",
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Copy, Download, LogOut, Search } from '@lucide/vue'
import { Button, CommandPalette, useToast, type CommandItem } from '@odium-ui/vue'

const toast = useToast()
const open = ref(false)

const items: CommandItem[] = [
  {
    id: 'copy-link',
    label: 'Copy link',
    icon: Copy,
    shortcut: ['⌘', '⇧', 'C'],
    action: () => toast('Link copied to the clipboard.'),
  },
  {
    id: 'export',
    label: 'Export report',
    icon: Download,
    shortcut: ['⌘', 'E'],
    action: () =>
      toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
        loading: 'Exporting the report…',
        success: 'Report exported.',
      }),
  },
  { id: 'sign-out', label: 'Sign out', description: 'Not in the demo', icon: LogOut, disabled: true },
]
</script>

<template>
  <div class="stack row">
    <Button :icon-left="Search" @click="open = true">Search commands</Button>
  </div>
  <CommandPalette v-model:open="open" :items="items" :hotkey="false" />
</template>
