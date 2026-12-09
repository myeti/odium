<script lang="ts">
export const meta = {
  title: 'Small',
  description:
    'small buttons (2rem) with a tighter gap: under a table, in a panel footer. With few pages, no ellipsis.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Pagination } from '@odium-ui/vue'

const page = ref(1)
</script>

<template>
  <Pagination v-model:page="page" :pages="5" small />
</template>
