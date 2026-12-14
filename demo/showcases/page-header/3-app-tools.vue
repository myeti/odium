<script lang="ts">
export const meta = {
  title: "The app's tools",
  description:
    "The end slot holds the app's own tools (search, notifications, account) after the page's actions. On phones they stay on the title's row, while the page's actions move to a second, small row that scrolls sideways.",
}
</script>

<script setup lang="ts">
import { Bell, Plus, Search } from '@lucide/vue'
import { Button, PageHeader } from '@odium-ui/vue'
</script>

<template>
  <PageHeader title="Customers" subtitle="2,841 active">
    <template #right>
      <Button main plain :icon-left="Plus">New customer</Button>
    </template>
    <template #end>
      <Button soft aria-label="Search" :icon-left="Search" />
      <Button soft aria-label="Notifications" :icon-left="Bell" />
    </template>
  </PageHeader>
  <!-- demo -->
  <p class="text muted small">
    Below <code>tablet</code>, a PageHeader placed after a <code>MainMenu</code> starts with a menu button opening the
    menu's drawer (<code>menu-label</code> names it): narrow the window to see it on this page's header.
  </p>
  <!-- /demo -->
</template>
