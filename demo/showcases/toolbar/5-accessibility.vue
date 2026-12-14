<script lang="ts">
export const meta = {
  title: 'Label and keyboard',
  description:
    'Named with label, a Toolbar is a group for assistive technology, which tells two toolbars apart. It is not an ARIA toolbar: its controls keep their own keys and their place in the Tab order.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Archive, Search, Trash2 } from '@lucide/vue'
import { Button, StringInput, Toolbar } from '@odium-ui/vue'

const query = ref('')
</script>

<template>
  <Toolbar label="Filters">
    <StringInput v-model="query" type="search" :icon="Search" placeholder="Search orders" aria-label="Search orders" />
  </Toolbar>
  <Toolbar label="Selection" small>
    <span class="text muted small">3 orders selected</span>
    <template #end>
      <Button soft :icon-left="Archive">Archive</Button>
      <Button danger soft :icon-left="Trash2">Delete</Button>
    </template>
  </Toolbar>
  <!-- demo -->
  <p class="text muted small">
    Read as "Filters, group" and "Selection, group". An ARIA <code>toolbar</code> would take the arrow keys that the
    inputs need. Every control still needs its own name: a Field label or an <code>aria-label</code>.
  </p>
  <!-- /demo -->
</template>
