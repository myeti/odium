<script lang="ts">
export const meta = {
  title: 'Tones',
  description:
    'Sent from code with useToast(), shown by the Toaster mounted once in the app. Neutral by default, or a tone with its own icon. A string is the message; an object adds a title.',
}
</script>

<script setup lang="ts">
import { Button, useToast } from '@odium-ui/vue'

const toast = useToast()
</script>

<template>
  <div class="stack row">
    <Button soft @click="toast('Settings saved.')">Neutral</Button>
    <Button main soft @click="toast.info({ title: 'New version', message: 'Reload to update.' })">Info</Button>
    <Button success soft @click="toast.success({ title: 'Saved', message: 'Your changes are live.' })">Success</Button>
    <Button warn soft @click="toast.warn('Storage almost full.')">Warn</Button>
    <Button danger soft @click="toast.danger({ title: 'Error', message: 'The report could not be deleted.' })">
      Danger
    </Button>
  </div>
</template>
