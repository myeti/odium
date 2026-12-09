<script lang="ts">
export const meta = {
  title: 'Square',
  description: 'A rounded square, for organizations and teams rather than people.',
}
</script>

<script setup lang="ts">
import { Avatar } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Avatar name="Acme Corp" square />
    <Avatar name="Globex" square size="large" />
    <Avatar name="Design Team" square size="xlarge" />
  </div>
</template>
