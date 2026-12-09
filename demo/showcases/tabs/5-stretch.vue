<script lang="ts">
export const meta = {
  title: 'Stretched',
  description:
    'stretch shares the full width between the tabs, underlined or as pills: for a few tabs in a narrow place.',
}
</script>

<script setup lang="ts">
import { Tab, Tabs } from '@odium-ui/vue'
</script>

<template>
  <Tabs stretch label="Section">
    <Tab name="details" title="Details"><p>The record's details.</p></Tab>
    <Tab name="history" title="History"><p>Its changes.</p></Tab>
  </Tabs>
  <Tabs pills stretch label="View">
    <Tab name="list" title="List"><p>As a list.</p></Tab>
    <Tab name="board" title="Board"><p>As a board.</p></Tab>
    <Tab name="timeline" title="Timeline"><p>On a timeline.</p></Tab>
  </Tabs>
</template>
