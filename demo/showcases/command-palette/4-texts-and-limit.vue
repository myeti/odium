<script lang="ts">
export const meta = {
  title: 'Texts and limit',
  description:
    'placeholder, empty-label and the footer hints change the texts, label the accessible name; limit caps the number of results, for long lists of commands.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { FileText, Search } from '@lucide/vue'
import { Button, CommandPalette, type CommandItem } from '@odium-ui/vue'

const open = ref(false)

const items: CommandItem[] = Array.from({ length: 40 }, (_, i) => ({
  id: `report-${i + 1}`,
  label: `Rapport ${i + 1}`,
  group: 'Rapports',
  icon: FileText,
}))
</script>

<template>
  <div class="stack row">
    <Button :icon-left="Search" @click="open = true">Rechercher un rapport</Button>
  </div>
  <CommandPalette
    v-model:open="open"
    :items="items"
    :hotkey="false"
    :limit="5"
    label="Rapports"
    placeholder="Rechercher un rapport…"
    empty-label="Aucun résultat"
    navigate-label="pour naviguer"
    select-label="pour ouvrir"
    close-label="pour fermer"
  />
</template>
