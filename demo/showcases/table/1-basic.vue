<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'Columns described as data, rows as objects with an id. numeric aligns a column to the end, with tabular digits. The caption says what the table is; it has no outer border, as it sits in a Panel.',
}
</script>

<script setup lang="ts">
import { Table } from '@odium-ui/vue'

const resources = [
  { id: 'cpu', metric: 'CPU', value: '42 %', limit: '80 %' },
  { id: 'mem', metric: 'Memory', value: '6.1 GB', limit: '8 GB' },
  { id: 'disk', metric: 'Disk', value: '118 GB', limit: '256 GB' },
]
</script>

<template>
  <Table
    :columns="[
      { key: 'metric', label: 'Metric' },
      { key: 'value', label: 'Usage', numeric: true },
      { key: 'limit', label: 'Limit', numeric: true },
    ]"
    :rows="resources"
    caption="Server resources"
  />
</template>
