<script lang="ts">
export const meta = {
  title: 'Icons',
  description:
    'The tone sets the icon; icon replaces it with any component or image URL, and false hides it. The icon is decorative: the text carries the meaning.',
}
</script>

<script setup lang="ts">
import { Megaphone } from '@lucide/vue'
import { Announcement } from '@odium-ui/vue'
</script>

<template>
  <div class="stack small">
    <Announcement soft warn :icon="Megaphone" title="Custom icon">Any component, or an image URL.</Announcement>
    <Announcement soft :icon="false" title="No icon">For a quieter message.</Announcement>
  </div>
</template>
