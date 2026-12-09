<script lang="ts">
export const meta = {
  title: 'Slots',
  description:
    'Left comes before the title (a back button, an icon), center is truly centered from tablet up and on its own row below, right is on the inline end. Left and right follow the reading direction.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { ArrowLeft, Download } from '@lucide/vue'
import { Button, Heading, ToggleInput } from '@odium-ui/vue'

const view = ref('chart')
</script>

<template>
  <Heading title="Revenue" subtitle="By region">
    <template #left>
      <Button small soft round aria-label="Back" :icon-left="ArrowLeft" />
    </template>
    <template #center>
      <ToggleInput
        v-model="view"
        aria-label="View"
        :options="[
          { label: 'Chart', value: 'chart' },
          { label: 'Table', value: 'table' },
        ]"
      />
    </template>
    <template #right>
      <Button small main plain :icon-left="Download">Export</Button>
    </template>
  </Heading>
</template>
