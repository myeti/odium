<script lang="ts">
export const meta = {
  title: 'Density and control sizes',
  description:
    'Every size is in rem, so the root font size sets the density of the whole UI: 14px compact (the default) or 16px comfortable. Controls are 2.5rem high, 2rem when small, so inputs and buttons line up.',
}
</script>

<script setup lang="ts">
import { Search } from '@lucide/vue'
import { Button, DescriptionItem, DescriptionList, StringInput } from '@odium-ui/vue'
import { settings } from '../../settings'
</script>

<template>
  <DescriptionList inline divided>
    <DescriptionItem label="Density">
      <code>{{ settings.density }}</code> — {{ settings.density === 'compact' ? '14px' : '16px' }} root font size
      (change it from Settings)
    </DescriptionItem>
    <DescriptionItem label="Control height">
      <div class="stack row">
        <StringInput type="search" :icon="Search" placeholder="2.5rem" aria-label="Search" />
        <Button main plain>Default</Button>
      </div>
    </DescriptionItem>
    <DescriptionItem label="Small">
      <div class="stack row">
        <StringInput type="search" :icon="Search" placeholder="2rem" aria-label="Search" small />
        <Button main plain small>Small</Button>
      </div>
    </DescriptionItem>
  </DescriptionList>
  <!-- demo -->
  <p class="text muted small">
    Control sizes are custom properties (<code>--od-control-height</code>…) set by <code>small</code>, or by a
    container: everything inside a small Toolbar is small.
  </p>
  <!-- /demo -->
</template>
