<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'In place of a page’s or a panel’s content when there is nothing yet: an icon, a title, a description, and the actions that fill it.',
}
</script>

<script setup lang="ts">
import { FolderOpen, Plus, Upload } from '@lucide/vue'
import { Button, EmptyState } from '@odium-ui/vue'
</script>

<template>
  <EmptyState
    :icon="FolderOpen"
    title="No reports yet"
    description="Reports you create or that are shared with you appear here."
  >
    <template #actions>
      <Button soft :icon-left="Upload">Import</Button>
      <Button main plain :icon-left="Plus">New report</Button>
    </template>
  </EmptyState>
</template>
