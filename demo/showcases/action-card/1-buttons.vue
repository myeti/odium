<script lang="ts">
export const meta = {
  title: 'Buttons',
  description:
    'The whole card is one button: an icon, a title, a description and an arrow. For get-started grids and shortcuts to a task; its name is the title then the description.',
  bare: true,
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { FileText, Upload } from '@lucide/vue'
import { ActionCard, Grid, GridItem } from '@odium-ui/vue'

const clicks = ref(0)
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <ActionCard
        title="Import data"
        description="CSV, Excel or a database connection."
        :icon="Upload"
        @click="clicks++"
      />
    </GridItem>
    <GridItem>
      <ActionCard title="New report" description="Start from a template." :icon="FileText" @click="clicks++" />
    </GridItem>
  </Grid>
  <p class="text muted">Clicked {{ clicks }} times.</p>
</template>
