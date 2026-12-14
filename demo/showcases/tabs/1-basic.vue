<script lang="ts">
export const meta = {
  title: 'Underlined tabs',
  description:
    'Views of the same content, one at a time: each Tab declares a tab and holds its panel. v-model is the active tab name; ←/→ follow the reading direction, Home/End go to the ends.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Tab, Tabs } from '@odium-ui/vue'

const active = ref('overview')
</script>

<template>
  <Tabs v-model="active" label="Project">
    <Tab name="overview" title="Overview"><p>The project at a glance.</p></Tab>
    <Tab name="activity" title="Activity"><p>What happened this week.</p></Tab>
    <Tab name="members" title="Members"><p>Who works on it.</p></Tab>
  </Tabs>
  <!-- demo -->
  <p class="text muted small">Active: {{ active }}</p>
  <!-- /demo -->
</template>
