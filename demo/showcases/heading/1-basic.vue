<script lang="ts">
export const meta = {
  title: 'Dividing a page',
  description:
    'A title with a subtitle, and actions on the right: it opens a part of the page, with more room above it than below, so it sits with the content it introduces. Level 2 by default.',
}
</script>

<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { Button, Heading } from '@odium-ui/vue'
</script>

<template>
  <Heading title="Dashboards" subtitle="Shared with your team">
    <template #right>
      <Button small soft :icon-left="Plus">New dashboard</Button>
    </template>
  </Heading>
  <p class="text muted">The content of the part comes right after its heading.</p>
</template>
