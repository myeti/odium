<script lang="ts">
export const meta = {
  title: 'Basic',
  description: 'Items with a title, an optional subtitle and a trailing meta text. A plain list, without separators.',
}
</script>

<script setup lang="ts">
import { List, ListItem } from '@odium-ui/vue'
</script>

<template>
  <List>
    <ListItem title="Two-factor authentication" subtitle="Enabled on all accounts" />
    <ListItem title="Single sign-on" subtitle="Okta, Google Workspace" />
    <ListItem title="Audit log retention" meta="365 days" />
  </List>
</template>
