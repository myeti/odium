<script lang="ts">
export const meta = {
  title: 'Siblings and boundaries',
  description:
    'siblings sets how many pages show on each side of the current one, boundaries how many always show at each end (1 by default). More pages to jump to, for long lists.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Pagination } from '@odium-ui/vue'

const page = ref(25)
</script>

<template>
  <Pagination v-model:page="page" :pages="50" :siblings="2" :boundaries="2" />
</template>
