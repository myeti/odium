<script lang="ts">
export const meta = {
  title: 'Image, text and actions',
  description:
    'A cover image on top (16 / 9, cropped to fill), a title (an h3), a short text and actions in the footer. Cards of a grid row share their height.',
  bare: true,
}
</script>

<script setup lang="ts">
import { FileText } from '@lucide/vue'
import { Button, Grid, GridItem, MediaCard } from '@odium-ui/vue'

// Gradient covers as inline SVG: no network images in the demo.
const cover = (from: string, to: string) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="16" height="9" fill="url(#g)"/></svg>`,
  )
</script>

<template>
  <Grid :cols="3">
    <GridItem>
      <MediaCard
        title="Quarterly review"
        text="Revenue, churn and the roadmap for Q1, in twelve slides."
        :image="cover('#98a6ff', '#c99bf0')"
      >
        <template #footer>
          <Button small soft>Share</Button>
          <Button small main plain>Open</Button>
        </template>
      </MediaCard>
    </GridItem>
    <GridItem>
      <MediaCard
        title="Data pipeline"
        text="Ingestion, cleaning and aggregation jobs, every hour."
        :image="cover('#3ccf8e', '#5ccfe6')"
      >
        <template #footer>
          <Button small soft :icon-left="FileText">Details</Button>
        </template>
      </MediaCard>
    </GridItem>
    <GridItem>
      <MediaCard title="Without an image" text="The body and the footer only." />
    </GridItem>
  </Grid>
</template>
