<script lang="ts">
export const meta = {
  title: 'Panes that scroll on their own',
  description:
    'In a screen page, a filled Grid shares the height between its rows, and a Panel with scroll scrolls its body while its header and footer stay. Here, a list beside its content; the page itself never moves.',
  bare: true,
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Badge, Grid, GridItem, List, ListItem, Panel } from '@odium-ui/vue'

const items = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
  title: `Event #${4120 - i}`,
  subtitle: ['Deploy finished', 'Backup completed', 'Login from a new device', 'Quota at 80%'][i % 4],
  meta: `${(i % 12) + 1}:0${i % 6} PM`,
}))
// The selected item follows the link (?event=…), as rows are links.
const route = useRoute()
const selected = computed(() => items.find((item) => String(item.id) === route.query.event) ?? items[0])
</script>

<template>
  <!-- demo -->
  <p class="text muted small">
    In a real screen page, <code>&lt;Grid fill&gt;</code> takes the page's height. Here the example sets the rows'
    height (<code>--od-grid-row-height</code>) to stand in for it.
  </p>
  <!-- /demo -->
  <!-- A documented custom property, standing in for the screen's height. -->
  <Grid :cols="12" :style="{ '--od-grid-row-height': '22rem' }">
    <GridItem :span-cols="5">
      <Panel title="Events" subtitle="24 today" scroll>
        <List divided interactive compact>
          <ListItem
            v-for="item in items"
            :key="item.id"
            :title="item.title"
            :subtitle="item.subtitle"
            :meta="item.meta"
            :selected="item.id === selected.id"
            :to="{ query: { event: item.id } }"
          />
        </List>
      </Panel>
    </GridItem>
    <GridItem :span-cols="7">
      <Panel :title="selected.title" :subtitle="selected.subtitle" scroll>
        <template #header><Badge success dot label="Resolved" /></template>
        <div class="stack">
          <p v-for="n in 6" :key="n" class="text">
            Details of the event, long enough to scroll: what happened, where, and what was done about it. The header
            stays while this text scrolls.
          </p>
        </div>
      </Panel>
    </GridItem>
  </Grid>
</template>
