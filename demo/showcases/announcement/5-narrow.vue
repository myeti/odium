<script lang="ts">
export const meta = {
  title: 'Narrow',
  description:
    'The announcement takes its width from its parent. Under 32rem, the actions move under the text, as in this narrow column.',
}
</script>

<script setup lang="ts">
import { Announcement, Button, Grid, GridItem } from '@odium-ui/vue'
</script>

<template>
  <Grid :cols="3">
    <GridItem>
      <Announcement warn title="Unsaved changes" dismissible>
        Leave the page without saving?
        <template #actions>
          <Button small soft>Discard</Button>
          <Button small warn plain>Save</Button>
        </template>
      </Announcement>
    </GridItem>
  </Grid>
</template>
