<script lang="ts">
export const meta = {
  title: 'Wrapping',
  description:
    'In a narrow place, the controls wrap onto new lines: the start group first, then the actions, which stay at the inline end.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Download, Plus, Search } from '@lucide/vue'
import { Button, Grid, GridItem, StringInput, ToggleInput, Toolbar } from '@odium-ui/vue'

const query = ref('')
const period = ref('week')
const periods = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
]
</script>

<template>
  <!-- A third of the width, as in a side column. -->
  <Grid :cols="3">
    <GridItem>
      <Toolbar label="Orders" small>
        <StringInput v-model="query" type="search" :icon="Search" placeholder="Search" aria-label="Search orders" />
        <ToggleInput v-model="period" aria-label="Period" :options="periods" />
        <template #end>
          <Button soft :icon-left="Download" aria-label="Export" />
          <Button main plain :icon-left="Plus">New</Button>
        </template>
      </Toolbar>
    </GridItem>
  </Grid>
</template>
