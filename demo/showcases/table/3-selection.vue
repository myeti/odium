<script lang="ts">
export const meta = {
  title: 'Selection',
  description:
    'selectable adds a checkbox column; v-model:selected holds the keys of the selected rows (row-key, id by default). The header checkbox selects every row, and is indeterminate when only some are.',
}
</script>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Button } from '@odium-ui/vue'
import { Table, type TableColumn } from '@odium-ui/vue/table'

type Invoice = { id: number; customer: string; amount: number }

const invoices: Invoice[] = [
  { id: 1042, customer: 'Ada Lovelace', amount: 1280 },
  { id: 1043, customer: 'Alan Turing', amount: 312.5 },
  { id: 1044, customer: 'Grace Hopper', amount: 9420 },
  { id: 1045, customer: 'Edsger Dijkstra', amount: 74.99 },
]

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

const columns: TableColumn<Invoice>[] = [
  { key: 'id', label: 'Invoice', format: (v) => `#${v}` },
  { key: 'customer', label: 'Customer' },
  { key: 'amount', label: 'Amount', numeric: true, format: (v) => money.format(v) },
]

const selected = ref<number[]>([1044])
const total = computed(() =>
  money.format(invoices.filter((i) => selected.value.includes(i.id)).reduce((sum, i) => sum + i.amount, 0)),
)
</script>

<template>
  <Table
    v-model:selected="selected"
    :columns="columns"
    :rows="invoices"
    caption="Invoices to pay"
    hide-caption
    selectable
  />
  <div class="stack row">
    <!-- demo -->
    <p class="text muted small">{{ selected.length }} selected · {{ total }}</p>
    <!-- /demo -->
    <Button small main plain :disabled="!selected.length">Pay</Button>
  </div>
</template>
