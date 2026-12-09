<script lang="ts">
export const meta = {
  title: 'Empty',
  description:
    'Without rows, the table shows empty-label (No data by default) or the empty slot: a small EmptyState with the way out. Here, search for a customer that doesn’t exist.',
}
</script>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { SearchX } from '@lucide/vue'
import { Button, EmptyState, Field, StringInput, Table } from '@odium-ui/vue'

const query = ref('Zuse')

const customers = [
  { id: 1, name: 'Ada Lovelace', city: 'London' },
  { id: 2, name: 'Alan Turing', city: 'Manchester' },
  { id: 3, name: 'Grace Hopper', city: 'New York' },
]

const rows = computed(() => customers.filter((c) => c.name.toLowerCase().includes(query.value.trim().toLowerCase())))
</script>

<template>
  <Field label="Search customers">
    <StringInput v-model="query" type="search" />
  </Field>
  <Table
    :columns="[
      { key: 'name', label: 'Name' },
      { key: 'city', label: 'City' },
    ]"
    :rows="rows"
    caption="Customers"
    hide-caption
  >
    <template #empty>
      <EmptyState small :icon="SearchX" title="No customers match" :description="`Nothing found for “${query}”.`">
        <template #actions>
          <Button small soft @click="query = ''">Clear the search</Button>
        </template>
      </EmptyState>
    </template>
  </Table>
</template>
