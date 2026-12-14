<script lang="ts">
export const meta = {
  title: 'Fit',
  description:
    'fit: the body has no padding, so its content reaches the panel’s edges — a List, a Table, a Chat: rows highlight from side to side. With scroll, the rows scroll under the header.',
}
</script>

<script setup lang="ts">
import { Grid, GridItem, List, ListItem, Panel } from '@odium-ui/vue'

const people = [
  { name: 'Ada Lovelace', role: 'Product lead', meta: 'Online' },
  { name: 'Grace Hopper', role: 'Engineering manager', meta: 'Busy' },
  { name: 'Alan Turing', role: 'Support engineer', meta: 'Away' },
]
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <Panel title="Team" subtitle="Default: padded">
        <List divided interactive>
          <ListItem
            v-for="person in people"
            :key="person.name"
            avatar
            :title="person.name"
            :subtitle="person.role"
            :meta="person.meta"
          />
        </List>
      </Panel>
    </GridItem>
    <GridItem>
      <Panel title="Team" subtitle="fit: edge to edge" fit>
        <List divided interactive>
          <ListItem
            v-for="person in people"
            :key="person.name"
            avatar
            :title="person.name"
            :subtitle="person.role"
            :meta="person.meta"
          />
        </List>
      </Panel>
    </GridItem>
  </Grid>
</template>
