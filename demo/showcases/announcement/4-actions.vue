<script lang="ts">
export const meta = {
  title: 'Actions and dismiss',
  description:
    'Small buttons in the actions slot, on the row’s end. dismissible adds a close button that only emits dismiss: the parent removes the announcement.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Announcement, Button } from '@odium-ui/vue'

const visible = ref(true)
</script>

<template>
  <Announcement v-if="visible" title="New version available" dismissible @dismiss="visible = false">
    Odium UI 2.0 brings data tables and charts.
    <template #actions>
      <Button small soft @click="visible = false">Later</Button>
      <Button small main plain>Update</Button>
    </template>
  </Announcement>
  <div v-else class="stack row">
    <Button small soft @click="visible = true">Show the announcement again</Button>
  </div>
</template>
