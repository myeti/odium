<script lang="ts">
export const meta = {
  title: 'Custom cells',
  description:
    'A cell-<key> slot renders a column’s cells, with the row and its value: an Avatar and an email, a Badge for the status, row actions. Icon-only actions need an aria-label naming the row.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Trash2 } from '@lucide/vue'
import { Avatar, Badge, Button } from '@odium-ui/vue'
import { Table, type TableColumn } from '@odium-ui/vue/table'

type Invoice = { id: number; customer: string; email: string; status: 'paid' | 'pending' | 'failed'; amount: number }

const invoices = ref<Invoice[]>([
  { id: 1042, customer: 'Ada Lovelace', email: 'ada@example.com', status: 'paid', amount: 1280 },
  { id: 1043, customer: 'Alan Turing', email: 'alan@example.com', status: 'pending', amount: 312.5 },
  { id: 1044, customer: 'Grace Hopper', email: 'grace@example.com', status: 'paid', amount: 9420 },
  { id: 1045, customer: 'Edsger Dijkstra', email: 'edsger@example.com', status: 'failed', amount: 74.99 },
])

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

const columns: TableColumn<Invoice>[] = [
  { key: 'id', label: 'Invoice', width: '6rem', format: (v) => `#${v}` },
  { key: 'customer', label: 'Customer' },
  { key: 'status', label: 'Status' },
  { key: 'amount', label: 'Amount', numeric: true, format: (v) => money.format(v) },
  { key: 'actions', label: 'Actions', align: 'end', width: '4rem' },
]

const statuses = {
  paid: { label: 'Paid', tone: { success: true } },
  pending: { label: 'Pending', tone: { warn: true } },
  failed: { label: 'Failed', tone: { danger: true } },
}

const remove = (id: number) => (invoices.value = invoices.value.filter((i) => i.id !== id))
</script>

<template>
  <Table :columns="columns" :rows="invoices" caption="Recent invoices" hide-caption>
    <template #cell-customer="{ row }">
      <div class="stack row nowrap">
        <Avatar :name="row.customer" size="small" decorative />
        <div>
          <p class="text strong">{{ row.customer }}</p>
          <p class="text muted xsmall">{{ row.email }}</p>
        </div>
      </div>
    </template>
    <template #cell-status="{ row }">
      <Badge dot v-bind="statuses[row.status].tone" :label="statuses[row.status].label" />
    </template>
    <template #cell-actions="{ row }">
      <Button small soft danger :aria-label="`Delete invoice ${row.id}`" :icon-left="Trash2" @click="remove(row.id)" />
    </template>
  </Table>
</template>
