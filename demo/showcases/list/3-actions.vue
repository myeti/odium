<script lang="ts">
export const meta = {
  title: 'Actions',
  description:
    'Buttons in the actions slot, at the end of the item. Icon-only actions need an aria-label naming the item.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Pencil, Trash2 } from '@lucide/vue'
import { Button, List, ListItem } from '@odium-ui/vue'

const people = ref([
  { name: 'Ada Lovelace', role: 'Analyst', seen: '2 min ago' },
  { name: 'Alan Turing', role: 'Cryptographer', seen: '1 h ago' },
  { name: 'Grace Hopper', role: 'Admiral', seen: 'Yesterday' },
])

const remove = (name: string) => (people.value = people.value.filter((p) => p.name !== name))
</script>

<template>
  <List divided>
    <ListItem v-for="p in people" :key="p.name" :title="p.name" :subtitle="p.role" avatar :meta="p.seen">
      <template #actions>
        <Button small soft :aria-label="`Edit ${p.name}`" :icon-left="Pencil" />
        <Button small soft danger :aria-label="`Remove ${p.name}`" :icon-left="Trash2" @click="remove(p.name)" />
      </template>
    </ListItem>
  </List>
</template>
