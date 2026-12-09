<script lang="ts">
export const meta = {
  title: 'Small',
  description:
    'small makes it 2rem high, like a small Button and the other small controls: for toolbars, where a small Toolbar sizes it without the prop.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, ToggleInput, Toolbar } from '@odium-ui/vue'
import { Download } from '@lucide/vue'

const status = ref<string | null>('all')
const range = ref<string | null>('7d')

const statuses = [
  { label: 'All', value: 'all' },
  { label: 'Open', value: 'open' },
  { label: 'Closed', value: 'closed' },
]
</script>

<template>
  <div class="stack row">
    <ToggleInput v-model="status" small :options="statuses" aria-label="Status" />
    <Button small soft :icon-left="Download">Export</Button>
  </div>
  <Toolbar label="Filters" small>
    <ToggleInput v-model="range" :options="['24h', '7d', '30d']" aria-label="Range" />
    <template #end><Button main plain>Apply</Button></template>
  </Toolbar>
</template>
