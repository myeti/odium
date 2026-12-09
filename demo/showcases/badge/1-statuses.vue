<script lang="ts">
export const meta = {
  title: 'Statuses',
  description:
    'A status as a pill: the style gives its color, a leading dot marks it as a state, and the label always says it. For a category or a keyword, use a Tag.',
}
</script>

<script setup lang="ts">
import { Badge } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Badge label="Draft" />
    <Badge main label="Trial" />
    <Badge success dot label="Paid" />
    <Badge warn dot label="Pending" />
    <Badge danger dot label="Failed" />
    <Badge invert label="Archived" />
  </div>
</template>
