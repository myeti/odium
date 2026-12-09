<script lang="ts">
export const meta = {
  title: 'Title and actions',
  description:
    "The page's title, its h1, with a subtitle and the page's own actions in the right slot. A plain row, lined up with the MainMenu's header; it goes in the Page's header slot, which keeps it at the top.",
}
</script>

<script setup lang="ts">
import { Download, Share2 } from '@lucide/vue'
import { Button, PageHeader } from '@odium-ui/vue'
</script>

<template>
  <PageHeader title="Analytics" subtitle="Last 30 days, all regions">
    <template #right>
      <Button soft :icon-left="Share2">Share</Button>
      <Button main plain :icon-left="Download">Export</Button>
    </template>
  </PageHeader>
</template>
