<script lang="ts">
export const meta = {
  title: 'Interactive, compact and selected',
  description:
    'interactive highlights the items on hover (links always do), compact tightens them, selected marks the current one (aria-current). Make items actionable with to, not with click handlers on the row.',
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Bell, Folder, Mail } from '@lucide/vue'
import { Grid, GridItem, List, ListItem } from '@odium-ui/vue'

const route = useRoute()
const current = computed(() => route.query.folder ?? 'Inbox')

const folders = [
  { name: 'Inbox', icon: Mail, count: '12' },
  { name: 'Notifications', icon: Bell, count: '3' },
  { name: 'Documents', icon: Folder, count: '128' },
]
</script>

<template>
  <Grid :cols="3">
    <GridItem>
      <List interactive compact>
        <ListItem
          v-for="f in folders"
          :key="f.name"
          :title="f.name"
          :icon="f.icon"
          :meta="f.count"
          :to="{ query: { folder: f.name } }"
          :selected="current === f.name"
        />
      </List>
    </GridItem>
  </Grid>
</template>
