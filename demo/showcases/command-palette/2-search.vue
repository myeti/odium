<script lang="ts">
export const meta = {
  title: 'Search',
  description:
    'Case and accents are ignored; every word must match the label, the group, a keyword or the description. Labels that start with the query rank first. Try clients, download or edit.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Download, Pencil, Search, Users } from '@lucide/vue'
import { Button, CommandPalette, type CommandItem } from '@odium-ui/vue'

const open = ref(false)

const items: CommandItem[] = [
  {
    id: 'customers',
    label: 'Customers',
    group: 'Pages',
    icon: Users,
    to: '/customers',
    keywords: ['clients', 'accounts'],
  },
  {
    id: 'export',
    label: 'Export report',
    group: 'Actions',
    description: 'CSV, last 30 days',
    icon: Download,
    keywords: ['download'],
  },
  { id: 'edit', label: 'Éditer le profil', group: 'Actions', description: 'In French', icon: Pencil },
]
</script>

<template>
  <div class="stack row">
    <Button :icon-left="Search" @click="open = true">Search commands</Button>
  </div>
  <CommandPalette v-model:open="open" :items="items" :hotkey="false" />
</template>
