<script lang="ts">
export const meta = {
  title: 'Accessible names',
  description:
    'A nav landmark named Breadcrumb around an ordered list. label renames the landmark and more-label the "…" button, to translate them.',
}
</script>

<script setup lang="ts">
import { House } from '@lucide/vue'
import { Breadcrumb } from '@odium-ui/vue'
</script>

<template>
  <Breadcrumb
    label="Fil d'Ariane"
    more-label="Afficher tout le chemin"
    :items="[
      { label: 'Accueil', to: '/', icon: House },
      { label: 'Espaces', to: '/styleguide/navigation' },
      { label: 'Acme', to: '/styleguide/navigation' },
      { label: 'Projets', to: '/styleguide/navigation' },
      { label: 'Refonte du site' },
    ]"
  />
</template>
