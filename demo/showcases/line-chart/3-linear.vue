<script lang="ts">
export const meta = {
  title: 'Straight lines',
  description:
    'curve="linear" joins the values with straight segments: for few points, or values that don’t change gradually, like a count per week.',
}
</script>

<script setup lang="ts">
import { LineChart } from '@odium-ui/vue'

const weeks = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8']
const releases = [
  { name: 'Web', values: [3, 5, 2, 6, 4, 7, 5, 8] },
  { name: 'Mobile', values: [1, 2, 2, 1, 3, 2, 4, 3] },
]
</script>

<template>
  <LineChart :labels="weeks" :series="releases" curve="linear" title="Releases per week" height="12rem" />
</template>
