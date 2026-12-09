<script lang="ts">
export const meta = {
  title: 'Icons and avatars',
  description:
    'A leading icon, an avatar (an image URL, or true for the title’s initials) or any content in the leading slot. divided adds rules between the items. The default slot adds content under the subtitle.',
}
</script>

<script setup lang="ts">
import { Database } from '@lucide/vue'
import { Badge, List, ListItem, ProgressCircle } from '@odium-ui/vue'
</script>

<template>
  <List divided>
    <ListItem title="Ada Lovelace" subtitle="Analyst" avatar meta="2 min ago" />
    <ListItem title="Production database" subtitle="PostgreSQL 17 · eu-west-1" :icon="Database" meta="Healthy">
      <Badge success soft label="Primary" />
    </ListItem>
    <ListItem title="Backup" subtitle="Nightly, kept 30 days" meta="72%">
      <template #leading><ProgressCircle :value="72" size="small" aria-label="Backup progress" /></template>
    </ListItem>
  </List>
</template>
