<script lang="ts">
export const meta = {
  title: 'Sticky header',
  description:
    'sticky caps the table’s height (--od-table-max-height, 30rem by default) and keeps the header in view while the rows scroll. The scroll area becomes focusable, so the keyboard can scroll it.',
}
</script>

<script setup lang="ts">
import { Table } from '@odium-ui/vue'

const regions = ['eu-west-1', 'us-east-1', 'ap-south-1', 'sa-east-1']
const servers = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: `srv-${String(i + 1).padStart(2, '0')}`,
  region: regions[i % regions.length],
  cpu: (i * 37 + 11) % 100,
}))
</script>

<template>
  <Table
    :columns="[
      { key: 'name', label: 'Server' },
      { key: 'region', label: 'Region' },
      { key: 'cpu', label: 'CPU', numeric: true, format: (v) => `${v} %` },
    ]"
    :rows="servers"
    caption="Servers"
    hide-caption
    sticky
    compact
    style="--od-table-max-height: 16rem"
  />
</template>
