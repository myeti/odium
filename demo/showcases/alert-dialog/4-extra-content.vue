<script lang="ts">
export const meta = {
  title: 'Extra content',
  description: 'The default slot adds content after the message: the details of an error, for instance.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { AlertDialog, Button, DescriptionItem, DescriptionList } from '@odium-ui/vue'

const open = ref(false)
</script>

<template>
  <div class="stack row">
    <Button danger soft @click="open = true">Run the import</Button>
  </div>
  <AlertDialog
    v-model:open="open"
    danger
    title="Import failed"
    message="3 rows couldn’t be read. Fix them and import the file again."
  >
    <DescriptionList inline divided>
      <DescriptionItem label="File" value="customers.csv" />
      <DescriptionItem label="Rows">12, 48, 211</DescriptionItem>
      <DescriptionItem label="Error">Invalid date in <code>signed_at</code></DescriptionItem>
    </DescriptionList>
  </AlertDialog>
</template>
