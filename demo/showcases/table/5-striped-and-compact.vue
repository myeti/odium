<script lang="ts">
export const meta = {
  title: 'Striped and compact',
  description:
    'striped tints every other row, for wide tables read across; compact reduces the cell padding, for dense data.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { SwitchInput, Table } from '@odium-ui/vue'

const striped = ref(true)
const compact = ref(true)

const servers = [
  { id: 1, name: 'srv-01', region: 'eu-west-1', cpu: '11 %', requests: '8,039' },
  { id: 2, name: 'srv-02', region: 'us-east-1', cpu: '48 %', requests: '15,958' },
  { id: 3, name: 'srv-03', region: 'ap-south-1', cpu: '85 %', requests: '23,877' },
  { id: 4, name: 'srv-04', region: 'sa-east-1', cpu: '22 %', requests: '31,796' },
  { id: 5, name: 'srv-05', region: 'eu-west-1', cpu: '59 %', requests: '39,715' },
]
</script>

<template>
  <div class="stack row">
    <SwitchInput v-model="striped" label="Striped" />
    <SwitchInput v-model="compact" label="Compact" />
  </div>
  <Table
    :columns="[
      { key: 'name', label: 'Server' },
      { key: 'region', label: 'Region' },
      { key: 'cpu', label: 'CPU', numeric: true },
      { key: 'requests', label: 'Requests / min', numeric: true },
    ]"
    :rows="servers"
    caption="Servers"
    hide-caption
    :striped="striped"
    :compact="compact"
  />
</template>
