<script lang="ts">
export const meta = {
  title: 'With selects',
  description:
    'A Combobox to filter by a value among many (searchable, clearable), a SelectInput for a short list such as the sort order. Small here, like everything in a small Toolbar.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Search } from '@lucide/vue'
import { Combobox, SelectInput, StringInput, Toolbar } from '@odium-ui/vue'

const query = ref('')
const owner = ref<string | null>(null)
const sort = ref('newest')
const owners = ['Ada Lovelace', 'Alan Turing', 'Grace Hopper', 'Edsger Dijkstra', 'Barbara Liskov']
const sorts = [
  { label: 'Newest first', value: 'newest' },
  { label: 'Oldest first', value: 'oldest' },
  { label: 'Most commented', value: 'comments' },
]
</script>

<template>
  <Toolbar label="Issues" small>
    <StringInput v-model="query" type="search" :icon="Search" placeholder="Search issues" aria-label="Search issues" />
    <Combobox v-model="owner" :options="owners" placeholder="Owner" aria-label="Owner" clearable />
    <template #end>
      <SelectInput v-model="sort" :options="sorts" aria-label="Sort" />
    </template>
  </Toolbar>
</template>
