<script lang="ts">
export const meta = {
  title: 'End',
  description: '.end pushes the items to the inline end: the actions of a form or a panel footer, the main one last.',
}
</script>

<script setup lang="ts">
import { Button } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row end">
    <Button soft>Cancel</Button>
    <Button main plain>Save</Button>
  </div>
</template>
