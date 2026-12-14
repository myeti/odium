<script lang="ts">
export const meta = {
  title: 'Pages',
  description:
    'First, previous, the page numbers with ellipses for the gaps, next and last. v-model:page is the current page, from 1. The number of buttons stays the same whatever the page, so they never move under the pointer.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Pagination } from '@odium-ui/vue'

const page = ref(6)
</script>

<template>
  <Pagination v-model:page="page" :pages="20" />
  <!-- demo -->
  <p class="text muted small">Page {{ page }} of 20</p>
  <!-- /demo -->
</template>
