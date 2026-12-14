<script lang="ts">
export const meta = {
  title: 'Status',
  description:
    'A dot at the bottom end: online, busy, away or offline. It is read after the name, "Ada Lovelace (online)", so the color is never the only cue.',
}
</script>

<script setup lang="ts">
import { Avatar } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Avatar name="Ada Lovelace" status="online" size="large" />
    <Avatar name="Alan Turing" status="busy" size="large" />
    <Avatar name="Grace Hopper" status="away" size="large" />
    <Avatar name="Edsger Dijkstra" status="offline" size="large" />
    <Avatar name="Barbara Liskov" status="busy" status-label="in a meeting" size="large" />
  </div>
  <!-- demo -->
  <p class="text muted small">
    <code>status-label</code> replaces the status in the name: "Barbara Liskov (in a meeting)".
  </p>
  <!-- /demo -->
</template>
