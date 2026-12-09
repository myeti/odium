<script lang="ts">
export const meta = {
  title: 'Loading',
  description:
    'loading dims the table under a spinner that blocks the pointer; the table is aria-busy and a live region announces loading-label. Keep the current rows while new ones load.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { SwitchInput, Table } from '@odium-ui/vue'

const loading = ref(true)

const invoices = [
  { id: 1042, customer: 'Ada Lovelace', amount: '$1,280.00' },
  { id: 1043, customer: 'Alan Turing', amount: '$312.50' },
  { id: 1044, customer: 'Grace Hopper', amount: '$9,420.00' },
]
</script>

<template>
  <div class="stack row">
    <SwitchInput v-model="loading" label="Loading" />
  </div>
  <Table
    :columns="[
      { key: 'id', label: 'Invoice', format: (v) => `#${v}` },
      { key: 'customer', label: 'Customer' },
      { key: 'amount', label: 'Amount', numeric: true },
    ]"
    :rows="invoices"
    caption="Invoices"
    hide-caption
    :loading="loading"
    loading-label="Loading the invoices…"
  />
</template>
