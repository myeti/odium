<script lang="ts">
export const meta = {
  title: 'Counts',
  description:
    'A number, shown as max+ beyond max (99 by default), in tabular figures so it does not shift as it changes. hidden-text completes it for screen readers.',
}
</script>

<script setup lang="ts">
import { Mail } from '@lucide/vue'
import { Badge, Button } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Badge main :count="8" />
    <Badge danger plain :count="120" hidden-text="unread messages" />
    <Badge warn :count="12" :max="9" hidden-text="alerts" />
    <Button soft :icon-left="Mail">Inbox <Badge main :count="3" hidden-text="unread" /></Button>
  </div>
  <!-- demo -->
  <p class="text muted small">
    Read as "99+ unread messages", "Inbox 3 unread": the count alone wouldn't say what it counts.
  </p>
  <!-- /demo -->
</template>
