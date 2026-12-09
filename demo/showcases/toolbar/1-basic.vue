<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'Over a table, a list or a chart: search and filters at the start, the first input taking the room left, and actions at the end, in the end slot.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Download, Plus, Search } from '@lucide/vue'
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
  <Toolbar label="Issues">
    <StringInput v-model="query" type="search" :icon="Search" placeholder="Search issues" aria-label="Search issues" />
    <ToggleInput v-model="status" aria-label="Status" :options="statuses" />
    <template #end>
      <Button soft :icon-left="Download">Export</Button>
      <Button main plain :icon-left="Plus">New issue</Button>
    </template>
  </Toolbar>
</template>
