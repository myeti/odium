<script lang="ts">
export const meta = {
  title: 'Toast component',
  description:
    'The item the Toaster renders, also exported to show a toast in place: a tone, a spinner while loading, an action slot. The close button only emits close: the parent removes the toast.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, Grid, GridItem, Toast } from '@odium-ui/vue'

const closed = ref<string[]>([])
const close = (name: string) => closed.value.push(name)
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <div class="stack small">
        <Toast
          v-if="!closed.includes('saved')"
          title="Saved"
          message="Your changes are live."
          success
          @close="close('saved')"
        />
        <Toast
          v-if="!closed.includes('export')"
          title="Exporting…"
          message="Preparing the PDF."
          loading
          @close="close('export')"
        />
        <Toast v-if="!closed.includes('archive')" message="Report moved to the archive." @close="close('archive')">
          <template #action><Button class="toast_action" small>Undo</Button></template>
        </Toast>
      </div>
    </GridItem>
  </Grid>
  <div v-if="closed.length" class="stack row">
    <Button small soft @click="closed = []">Show them again</Button>
  </div>
</template>
