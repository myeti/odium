<script lang="ts">
export const meta = {
  title: 'Tones',
  description:
    'The accent by default; success, warn or danger when the value means it: a task done, a quota close to its limit, a full disk.',
}
</script>

<script setup lang="ts">
import { ProgressBar } from '@odium-ui/vue'
</script>

<template>
  <ProgressBar :value="62" label="Storage" show-value />
  <ProgressBar :value="100" label="Import" show-value success />
  <ProgressBar :value="87" label="Monthly quota" show-value warn />
  <ProgressBar :value="98" label="Disk space" show-value danger />
</template>
