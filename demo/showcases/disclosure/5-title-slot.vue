<script lang="ts">
export const meta = {
  title: 'Custom title',
  description:
    'The title slot replaces the title text with markup, a badge after it for instance. The title prop is still required.',
}
</script>

<script setup lang="ts">
import { Badge, Disclosure } from '@odium-ui/vue'
</script>

<template>
  <Disclosure title="Pending invitations" subtitle="Sent this week">
    <template #title>
      <span class="stack row small">Pending invitations <Badge main label="3" /></span>
    </template>
    <p>Ada, Grace and Margaret haven't joined yet.</p>
  </Disclosure>
</template>
