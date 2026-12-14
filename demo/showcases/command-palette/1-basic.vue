<script lang="ts">
export const meta = {
  title: 'Pages and actions',
  description:
    'A search box over commands, grouped under their group label: pages to go to (to) and actions to run (action). Type to filter, ↑/↓ to move, Enter to run, Escape to close.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { LayoutDashboard, Search, UserPlus, UserRound, Users } from '@lucide/vue'
import { Button, CommandPalette, useToast, type CommandItem } from '@odium-ui/vue'

const toast = useToast()
const open = ref(false)
const last = ref('none')

const items: CommandItem[] = [
  { id: 'overview', label: 'Overview', group: 'Pages', icon: LayoutDashboard, to: '/overview' },
  { id: 'customers', label: 'Customers', group: 'Pages', icon: Users, to: '/customers' },
  { id: 'profile', label: 'Profile', group: 'Pages', icon: UserRound, to: '/profile' },
  {
    id: 'new-customer',
    label: 'New customer',
    group: 'Actions',
    icon: UserPlus,
    action: () => toast.success({ title: 'Customer created', message: 'Ada Lovelace was added.' }),
  },
]
</script>

<template>
  <div class="stack row">
    <Button :icon-left="Search" @click="open = true">Search commands</Button>
  </div>
  <!-- demo -->
  <p class="text muted small">Last command: {{ last }}</p>
  <!-- /demo -->
  <!-- demo -->
  <p class="text muted small">
    ⌘K (Ctrl+K elsewhere) toggles a palette from anywhere: this app's own palette has it, so this one sets
    <code>:hotkey="false"</code> and opens with the button.
  </p>
  <!-- /demo -->
  <CommandPalette v-model:open="open" :items="items" :hotkey="false" @select="last = $event.label" />
</template>
