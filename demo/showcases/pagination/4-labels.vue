<script lang="ts">
export const meta = {
  title: 'Accessible names',
  description:
    'A nav landmark around native buttons, each with a name: Page 3, Next page. The label props and page-label rename them, to translate them. Unavailable buttons are aria-disabled, so the focus stays put.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Pagination } from '@odium-ui/vue'

const page = ref(1)
</script>

<template>
  <Pagination
    v-model:page="page"
    :pages="12"
    label="Pagination des résultats"
    first-label="Première page"
    previous-label="Page précédente"
    next-label="Page suivante"
    last-label="Dernière page"
    :page-label="(n) => `Aller à la page ${n}`"
  />
</template>
