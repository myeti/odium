<script lang="ts">
export const meta = {
  title: 'Pagination',
  description:
    'The table has no pagination of its own: the parent sorts every row, slices a page and adds a Pagination. manual-sort tells the table the rows are already sorted, so the headers only reflect the sort.',
}
</script>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Pagination } from '@odium-ui/vue'
import { Table, type TableColumn, type TableSort } from '@odium-ui/vue/table'

type Server = { id: number; name: string; region: string; cpu: number; requests: number }

const regions = ['eu-west-1', 'us-east-1', 'ap-south-1', 'sa-east-1']
const servers: Server[] = Array.from({ length: 42 }, (_, i) => ({
  id: i + 1,
  name: `srv-${String(i + 1).padStart(2, '0')}`,
  region: regions[i % regions.length],
  cpu: (i * 37 + 11) % 100,
  requests: ((i * 7919) % 50000) + 120,
}))

const columns: TableColumn<Server>[] = [
  { key: 'name', label: 'Server', sortable: true },
  { key: 'region', label: 'Region', sortable: true },
  { key: 'cpu', label: 'CPU', numeric: true, sortable: true, format: (v) => `${v} %` },
  { key: 'requests', label: 'Requests / min', numeric: true, sortable: true, format: (v) => v.toLocaleString('en-US') },
]

const perPage = 8
const page = ref(1)
const sort = ref<TableSort | null>(null)

const sorted = computed(() => {
  const s = sort.value
  if (!s) return servers
  const key = s.key as keyof Server
  const factor = s.direction === 'asc' ? 1 : -1
  return [...servers].sort((a, b) => (a[key] < b[key] ? -factor : a[key] > b[key] ? factor : 0))
})
const rows = computed(() => sorted.value.slice((page.value - 1) * perPage, page.value * perPage))

// A new order starts from the first page.
watch(sort, () => (page.value = 1))
</script>

<template>
  <Table v-model:sort="sort" :columns="columns" :rows="rows" caption="Servers" hide-caption manual-sort compact />
  <div class="stack row end">
    <Pagination v-model:page="page" :pages="Math.ceil(servers.length / perPage)" small />
  </div>
</template>
