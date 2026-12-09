<script lang="ts">
export const meta = {
  title: 'Tones',
  description:
    'The tone sets the icon next to the title and the color of the button: main (info, the default), success, warn or danger.',
}
</script>

<script setup lang="ts">
import { Button, useAlert } from '@odium-ui/vue'

const alert = useAlert()
</script>

<template>
  <div class="stack row">
    <Button
      main
      soft
      @click="alert({ tone: 'main', title: 'New version available', message: 'Reload to get the latest features.' })"
    >
      Info
    </Button>
    <Button
      success
      soft
      @click="alert({ tone: 'success', title: 'Export ready', message: 'The report was sent to your inbox.' })"
    >
      Success
    </Button>
    <Button
      warn
      soft
      @click="alert({ tone: 'warn', title: 'Storage almost full', message: 'You have used 92% of your storage.' })"
    >
      Warn
    </Button>
    <Button
      danger
      soft
      @click="alert({ tone: 'danger', title: 'Sync failed', message: 'The data source could not be reached.' })"
    >
      Danger
    </Button>
  </div>
</template>
