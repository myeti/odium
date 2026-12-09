<script lang="ts">
export const meta = {
  title: 'Missing values',
  description:
    'null means no data: the label keeps its place with no column, unlike 0. Here the sensor was offline on Wednesday, and nothing was sold on Sunday.',
}
</script>

<script setup lang="ts">
import { ColumnChart } from '@odium-ui/vue'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const visits = [{ name: 'Visitors', values: [412, 388, null, 431, 502, 618, 0] }]
</script>

<template>
  <ColumnChart :labels="days" :series="visits" title="Store visitors per day" height="12rem" />
</template>
