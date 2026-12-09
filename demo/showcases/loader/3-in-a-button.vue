<script lang="ts">
export const meta = {
  title: 'In a button',
  description:
    'A loading button by composition: a small Loader in place of the icon. Give it the text as its label, so the button reads “Saving…” once, not “Loading… Saving…”.',
}
</script>

<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { Save } from '@lucide/vue'
import { Button, Loader } from '@odium-ui/vue'

const saving = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
onUnmounted(() => clearTimeout(timer))

const save = () => {
  if (saving.value) return
  saving.value = true
  timer = setTimeout(() => (saving.value = false), 2000)
}
</script>

<template>
  <div class="stack row">
    <Button main plain :icon-left="saving ? undefined : Save" @click="save">
      <Loader v-if="saving" size="small" label="Saving…" />
      <template v-else>Save</template>
    </Button>
  </div>
</template>
