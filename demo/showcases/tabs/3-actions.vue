<script lang="ts">
export const meta = {
  title: 'Actions',
  description: 'The right slot puts actions next to the tab list, on the inline end: actions on the current view.',
}
</script>

<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { Button, Tab, Tabs } from '@odium-ui/vue'
</script>

<template>
  <Tabs label="Team">
    <Tab name="members" title="Members" tag="8"><p>Eight people in the team.</p></Tab>
    <Tab name="invitations" title="Invitations" tag="2"><p>Two invitations waiting.</p></Tab>
    <template #right>
      <Button small main plain :icon-left="Plus">Invite</Button>
    </template>
  </Tabs>
</template>
