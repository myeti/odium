<script lang="ts">
export const meta = {
  title: 'Next to a name',
  description:
    'When the name is visible next to it (a table cell, a list), the avatar is decorative: hidden from assistive technology, so the name is not read twice.',
}
</script>

<script setup lang="ts">
import { Avatar } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row small nowrap">
    <Avatar name="Ada Lovelace" decorative />
    <div>
      <p class="text strong">Ada Lovelace</p>
      <p class="text muted xsmall">ada@example.com</p>
    </div>
  </div>
</template>
