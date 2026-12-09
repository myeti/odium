<script setup lang="ts">
// A styleguide category: a card per component.
import { ActionCard, Grid, GridItem } from '@odium-ui/vue'
import type { Category } from './styleguide'

defineProps<{ category: Category }>()
</script>

<template>
  <Grid :cols="3">
    <GridItem v-for="component in category.components" :key="component.name">
      <ActionCard
        :title="component.title"
        :description="component.description"
        :icon="category.icon"
        :to="`/styleguide/${category.name}/${component.name}`"
      />
    </GridItem>
  </Grid>
</template>
