<script lang="ts">
export const meta = {
  title: 'Ratio and alternative text',
  description:
    'The cover is decorative by default; give image-alt when the image carries information. The --od-media-card-ratio custom property changes its shape.',
  bare: true,
}
</script>

<script setup lang="ts">
import { Grid, GridItem, MediaCard } from '@odium-ui/vue'

// A chart-like cover as inline SVG: no network images in the demo.
const bars =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 3"><rect width="4" height="3" fill="#232838"/><rect x="0.5" y="1.6" width="0.6" height="1" fill="#98a6ff"/><rect x="1.7" y="1" width="0.6" height="1.6" fill="#98a6ff"/><rect x="2.9" y="0.4" width="0.6" height="2.2" fill="#3ccf8e"/></svg>',
  )
</script>

<template>
  <Grid :cols="3">
    <GridItem>
      <MediaCard
        title="Sign-ups"
        text="Three months of growth."
        :image="bars"
        image-alt="Columns rising from January to March"
        style="--od-media-card-ratio: 4 / 3"
      />
    </GridItem>
  </Grid>
  <!-- demo -->
  <p class="text muted small">The <code>media</code> slot replaces the image with any content: a video, a chart.</p>
  <!-- /demo -->
</template>
