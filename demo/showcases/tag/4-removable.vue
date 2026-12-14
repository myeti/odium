<script lang="ts">
export const meta = {
  title: 'Removable',
  description:
    'A remove button after the text, for applied filters or chosen values. It emits remove; the button is named "Remove" and the label, "Remove Design".',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { RotateCcw } from '@lucide/vue'
import { Button, Tag } from '@odium-ui/vue'

const all = ['Design', 'Vue', 'Accessibility', 'RTL']
const filters = ref([...all])

const remove = (filter: string) => (filters.value = filters.value.filter((f) => f !== filter))
</script>

<template>
  <div class="stack row">
    <Tag v-for="filter in filters" :key="filter" soft removable :label="filter" @remove="remove(filter)" />
    <!-- demo -->
    <Button v-if="filters.length < all.length" small soft :icon-left="RotateCcw" @click="filters = [...all]">
      Reset
    </Button>
    <!-- /demo -->
  </div>
  <!-- demo -->
  <p class="text muted small">
    Pass the text as <code>label</code>, not in the slot, so that the button's name includes it;
    <code>remove-label</code> translates it ("Retirer Design").
  </p>
  <!-- /demo -->
</template>
