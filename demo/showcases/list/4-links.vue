<script lang="ts">
export const meta = {
  title: 'Links',
  description:
    'With to, the title is a link stretched over the whole row (a RouterLink when vue-router is installed); the actions stay separate buttons above it.',
}
</script>

<script setup lang="ts">
import { EllipsisVertical, FileText, Server } from '@lucide/vue'
import { Button, List, ListItem } from '@odium-ui/vue'
</script>

<template>
  <List divided>
    <ListItem
      title="API gateway"
      subtitle="3 instances"
      :icon="Server"
      :to="{ query: { resource: 'gateway' } }"
      meta="Degraded"
    >
      <template #actions>
        <Button small soft aria-label="More about API gateway" :icon-left="EllipsisVertical" />
      </template>
    </ListItem>
    <ListItem
      title="Monthly report.pdf"
      subtitle="2.4 MB"
      :icon="FileText"
      :to="{ query: { resource: 'report' } }"
      meta="Dec 1"
    />
  </List>
</template>
