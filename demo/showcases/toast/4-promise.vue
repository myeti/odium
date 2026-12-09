<script lang="ts">
export const meta = {
  title: 'Promise',
  description:
    'toast.promise shows a loading toast that turns into a success or an error when the Promise settles. Here the Promise resolves or rejects after 2 seconds.',
}
</script>

<script setup lang="ts">
import { Button, useToast } from '@odium-ui/vue'

const toast = useToast()

const wait = (ok: boolean) =>
  new Promise<string>((resolve, reject) =>
    setTimeout(() => (ok ? resolve('Q3 report') : reject(new Error('Network error'))), 2000),
  )

const exportPdf = () =>
  toast.promise(wait(true), {
    loading: { title: 'Exporting…', message: 'Preparing the PDF.' },
    success: (name) => ({ title: 'Exported', message: `${name} is ready.` }),
    error: (error) => ({ title: 'Export failed', message: (error as Error).message }),
  })

const sync = () =>
  toast.promise(wait(false), {
    loading: 'Syncing the data source…',
    success: 'Synced',
    error: (error) => ({ title: 'Sync failed', message: (error as Error).message }),
  })
</script>

<template>
  <div class="stack row">
    <Button main plain @click="exportPdf">Export (resolves)</Button>
    <Button danger soft @click="sync">Sync (rejects)</Button>
  </div>
</template>
