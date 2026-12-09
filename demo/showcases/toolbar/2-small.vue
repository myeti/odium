<script lang="ts">
export const meta = {
  title: 'Small',
  description:
    'Everything inside a small Toolbar is small: Buttons, inputs and ToggleInput share the same 2rem height, text and icons, with no small prop on each. For panels and dense pages.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Filter, Plus, Search } from '@lucide/vue'
import { Button, StringInput, ToggleInput, Toolbar } from '@odium-ui/vue'

const query = ref('')
const status = ref('all')
const statuses = [
  { label: 'All', value: 'all' },
  { label: 'Open', value: 'open' },
  { label: 'Closed', value: 'closed' },
]
</script>

<template>
  <Toolbar label="Issues" small>
    <StringInput v-model="query" type="search" :icon="Search" placeholder="Search issues" aria-label="Search issues" />
    <ToggleInput v-model="status" aria-label="Status" :options="statuses" />
    <template #end>
      <Button soft :icon-left="Filter" aria-label="More filters" />
      <Button main plain :icon-left="Plus">New issue</Button>
    </template>
  </Toolbar>
</template>
