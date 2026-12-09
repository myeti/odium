<script lang="ts">
export const meta = {
  title: 'Pictures and initials',
  description:
    "A person's picture, or the initials of their name when there is none, or when it fails to load. The name is also the avatar's accessible name.",
}
</script>

<script setup lang="ts">
import { Avatar } from '@odium-ui/vue'

// An inline SVG picture (no network).
const picture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#3987e5"/><circle cx="32" cy="26" r="12" fill="#dbe8fb"/><path d="M10 64c2-14 11-20 22-20s20 6 22 20z" fill="#dbe8fb"/></svg>',
)}`
</script>

<template>
  <div class="stack row">
    <Avatar name="Grace Hopper" :src="picture" size="large" />
    <Avatar name="Ada Lovelace" size="large" />
    <Avatar name="Broken link" src="/missing.png" size="large" />
  </div>
</template>
