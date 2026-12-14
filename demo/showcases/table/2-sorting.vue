<script lang="ts">
export const meta = {
  title: 'Sorting',
  description:
    'sortable columns get a button in their header: click once for ascending, again for descending, a third time to reset. Raw values are compared (numbers, dates, natural text order); format only changes the text shown.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Table, type TableColumn, type TableSort } from '@odium-ui/vue/table'

type Invoice = { id: number; customer: string; date: string; amount: number }

const invoices: Invoice[] = [
  { id: 1042, customer: 'Ada Lovelace', date: '2026-11-28', amount: 1280 },
  { id: 1043, customer: 'Alan Turing', date: '2026-11-29', amount: 312.5 },
  { id: 1044, customer: 'Grace Hopper', date: '2026-12-01', amount: 9420 },
  { id: 1045, customer: 'Edsger Dijkstra', date: '2026-12-02', amount: 74.99 },
  { id: 1046, customer: 'Barbara Liskov', date: '2026-12-03', amount: 2150 },
]

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const day = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' })

const columns: TableColumn<Invoice>[] = [
  { key: 'id', label: 'Invoice', sortable: true, width: '6rem', format: (v) => `#${v}` },
  { key: 'customer', label: 'Customer', sortable: true },
  { key: 'date', label: 'Date', sortable: true, format: (v) => day.format(new Date(v)) },
  { key: 'amount', label: 'Amount', numeric: true, sortable: true, format: (v) => money.format(v) },
]

const sort = ref<TableSort | null>({ key: 'date', direction: 'desc' })
</script>

<template>
  <Table v-model:sort="sort" :columns="columns" :rows="invoices" caption="Recent invoices" hide-caption />
  <!-- demo -->
  <p class="text muted small">Sorted by {{ sort ? `${sort.key} (${sort.direction})` : 'nothing' }}</p>
  <!-- /demo -->
</template>
