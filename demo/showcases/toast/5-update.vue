<script lang="ts">
export const meta = {
  title: 'Update and dismiss',
  description:
    'Every call returns the toast’s id: toast.update replaces its content and restarts its timer, toast.dismiss closes it. Without an id, dismiss closes every toast.',
}
</script>

<script setup lang="ts">
import { Button, useToast } from '@odium-ui/vue'

const toast = useToast()

const upload = () => {
  const id = toast({ title: 'Uploading 3 files…', duration: 0 })
  setTimeout(() => toast.update(id, { title: '2 of 3 files uploaded', duration: 0 }), 1000)
  setTimeout(() => toast.update(id, { tone: 'success', title: 'Uploaded', message: '3 files are ready.' }), 2000)
}

let last: number | undefined
const show = () => (last = toast({ message: 'Closed by the next button.', duration: 0 }))
const dismiss = () => last !== undefined && toast.dismiss(last)
</script>

<template>
  <div class="stack row">
    <Button soft @click="upload">Upload files</Button>
    <Button soft @click="show">Show a toast</Button>
    <Button soft @click="dismiss">Dismiss it</Button>
  </div>
</template>
