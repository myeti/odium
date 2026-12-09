<script lang="ts">
export const meta = {
  title: 'Live region',
  description:
    'A status by default, read politely by screen readers; urgent makes it an alert, read at once, for errors only. Render it when the event happens (v-if) so it is announced.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Announcement, Button } from '@odium-ui/vue'

const result = ref<'saved' | 'failed' | null>(null)
</script>

<template>
  <div class="stack row">
    <Button soft @click="result = 'saved'">Save</Button>
    <Button danger soft @click="result = 'failed'">Save (fails)</Button>
  </div>
  <Announcement v-if="result === 'saved'" success title="Saved">Your changes are live.</Announcement>
  <Announcement v-else-if="result === 'failed'" danger urgent title="Couldn’t save">
    The server didn’t respond. Try again in a moment.
  </Announcement>
</template>
