<script lang="ts">
export const meta = {
  title: 'Sizes',
  description:
    'small (1.5rem) in dense rows, medium (2rem, the default) in lists and menus, large (3rem) and xlarge (4rem) on cards and profiles.',
}
</script>

<script setup lang="ts">
import { Avatar } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Avatar name="Ada Lovelace" size="small" />
    <Avatar name="Ada Lovelace" />
    <Avatar name="Ada Lovelace" size="large" />
    <Avatar name="Ada Lovelace" size="xlarge" />
  </div>
</template>
