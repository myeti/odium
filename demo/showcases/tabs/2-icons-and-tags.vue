<script lang="ts">
export const meta = {
  title: 'Icons, tags and disabled',
  description:
    'A tab can have an icon before its title and a tag after it (a count). A disabled tab is skipped by the arrow keys.',
}
</script>

<script setup lang="ts">
import { Activity, Bell, LayoutDashboard, Users } from '@lucide/vue'
import { Tab, Tabs } from '@odium-ui/vue'
</script>

<template>
  <Tabs label="Project">
    <Tab name="overview" title="Overview" :icon="LayoutDashboard"><p>The project at a glance.</p></Tab>
    <Tab name="activity" title="Activity" :icon="Activity" tag="12"><p>Twelve events this week.</p></Tab>
    <Tab name="members" title="Members" :icon="Users"><p>Who works on it.</p></Tab>
    <Tab name="alerts" title="Alerts" :icon="Bell" disabled><p>No alerts on this plan.</p></Tab>
  </Tabs>
</template>
